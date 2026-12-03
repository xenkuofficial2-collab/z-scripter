# -*- coding: utf-8 -*-
                                                                         
                                                                        
                                                                  
                                                                         
 
                                                                         
                                                                           
         

lambda do ||
                                                                     
  ENV['USERNAME'] = ENV['USER'] if !ENV.key?('USERNAME') && ENV['USER']
                                                                          
                                                                    
  if defined?(System) && System.respond_to?(:data_directory)
    app_data = System.data_directory
    app_data += '/' unless app_data.end_with?('/', '\\')
    %w[AppData APPDATA LOCALAPPDATA].each do |variable|
      ENV[variable] = app_data unless ENV.key?(variable)
    end
  end
  ENV['USERPROFILE'] = ENV['HOME'] if !ENV.key?('USERPROFILE') && ENV['HOME']
end.call

unless defined?(DL)
  module DL
    TYPE_VOID = 0
    TYPE_INT = 4
    TYPE_LONG = 5
    SIZEOF_VOIDP = [nil].pack('p').size
    SIZEOF_INT = [0].pack('i!').size

                                                                       
                                                                      
                                                                         
                                                                  
    class Symbol
      attr_reader :library, :function

      def initialize(library, function)
        @library = library
        @function = function
      end
    end

    class Handle
      def initialize(library)
        @library = library
      end

      def [](function)
        Symbol.new(@library, function)
      end

      alias sym []
    end

    def self.dlopen(library)
      Handle.new(library)
    end

    class CFunc
      attr_reader :ctype, :name, :calltype

      def initialize(symbol, return_type = TYPE_VOID, name = nil, calltype = :cdecl)
        @symbol = symbol
        @ctype = return_type.nil? ? TYPE_VOID : Integer(return_type)
        @name = name
        @calltype = calltype || :cdecl
        @api = nil
      end

      def call(arguments)
                                                                        
                                                                             
        @api ||= Win32API.new(@symbol.library.to_s.dup, @symbol.function.to_s.dup, '', @ctype == TYPE_VOID ? 'v' : 'i')
        result = @api.call(*Array(arguments))
        @ctype == TYPE_VOID ? nil : result
      end
    end

                                                
    def self.malloc(size)
      bytes = "\0" * Integer(size)
      bytes.force_encoding('ASCII-8BIT') if bytes.respond_to?(:force_encoding)
      bytes
    end

                                                                           
                                                                            
                                              
    class CPtr
      def self.[](address)
        address.is_a?(self) ? address : new(address)
      end

      def self.malloc(size, _free = nil)
        new(DL.malloc(size))
      end

      def initialize(address, size = nil, offset = 0, _free = nil)
        @address_token = nil
        region = address.is_a?(Integer) && defined?(ZRGSS_Win32Compat) && ZRGSS_Win32Compat.respond_to?(:owned_region) ? ZRGSS_Win32Compat.owned_region(address) : nil
        if address.is_a?(CPtr)
          @storage = address.__storage
          @offset = address.__offset + offset
          @address_token = address.__address_token
        elsif address.is_a?(String)
          @storage = address
          @offset = offset
        elsif region
          @storage, base = region
          @offset = base + offset
        elsif address.is_a?(Integer)
                                                                           
                                                               
          @address_token = address
          @storage = DL.malloc(0)
          @offset = offset
        else
          @storage = DL.malloc(size || 0)
          @offset = offset
        end
      end

                                                                        
      def [](index, length = nil)
        raise TypeError, 'unmanaged pointer byte access is unsupported' if @address_token
        return zrgss_byte(@offset + Integer(index)) || 0 if length.nil?
        start = @offset + Integer(index)
        length = Integer(length)
        raise IndexError, 'CPtr read outside its buffer' if start < 0 || length < 0 || start + length > @storage.bytesize
        zrgss_binary(@storage)[start, length]
      end

                                                                        
      def []=(index, value, *rest)
        raise TypeError, 'unmanaged pointer byte access is unsupported' if @address_token
        return zrgss_store(@offset + Integer(index), Integer(value)) if rest.empty?
        start = @offset + Integer(index)
        length = Integer(value)
        raise IndexError, 'CPtr write outside its buffer' if start < 0 || length < 0 || start + length > @storage.bytesize
        bytes = zrgss_binary(String(rest[0]))[0, length].ljust(length, "\0")
        at = 0
        bytes.each_byte do |byte|
          zrgss_store(start + at, byte)
          at += 1
        end
        rest[0]
      end

      def size
        @address_token ? 0 : [@storage.bytesize - @offset, 0].max
      end

                                                                           
                                                              
      def to_s(length = nil)
        return self[0, Integer(length)] if length
        bytes = self[0, size]
        bytes[0, bytes.index("\0") || bytes.size]
      end

      def to_str(length = nil)
        self[0, length.nil? ? size : Integer(length)]
      end

      def setbyte(index, value)
        self[index] = value
      end

      def +(offset)
        self.class.new(self, nil, Integer(offset))
      end

      def ptr
        self
      end

                                                                              
                                                                           
                                                                      
      def to_i
        return @address_token + @offset if @address_token
        return @storage if @offset.zero?
        if defined?(ZRGSS_Win32Compat) && ZRGSS_Win32Compat.respond_to?(:pin_pointers)
          ZRGSS_Win32Compat.pin_pointers([@storage])
          address = ZRGSS_Win32Compat::RAW_PACK.bind([@storage]).call('p').unpack(SIZEOF_VOIDP == 8 ? 'Q' : 'L')[0]
          return address + @offset
        end
        zrgss_binary(@storage)[@offset, @storage.bytesize - @offset]
      end

      protected

      def __storage
        @storage
      end

      def __offset
        @offset
      end

      def __address_token
        @address_token
      end

      private

                                                                
      def zrgss_binary(string)
        return string unless string.respond_to?(:force_encoding)
        copy = String.new(string)
        copy.force_encoding('ASCII-8BIT')
      end

      RAW_GETBYTE = ''.respond_to?(:getbyte) ? String.instance_method(:getbyte) : nil
      RAW_SETBYTE = ''.respond_to?(:setbyte) ? String.instance_method(:setbyte) : nil
      RAW_STRING_AREF = String.instance_method(:[])
      RAW_STRING_ASET = String.instance_method(:[]=)

                                                           
      def zrgss_byte(index)
        if @storage.is_a?(String)
          return RAW_GETBYTE.bind(@storage).call(index) if RAW_GETBYTE
          return RAW_STRING_AREF.bind(@storage).call(index)
        end
        @storage.respond_to?(:getbyte) ? @storage.getbyte(index) : @storage[index]
      end

                                                                       
      def zrgss_store(index, byte)
        if @storage.is_a?(String)
          return RAW_SETBYTE.bind(@storage).call(index, byte) if RAW_SETBYTE
          return RAW_STRING_ASET.bind(@storage).call(index, byte)
        end
        if @storage.respond_to?(:setbyte)
          @storage.setbyte(index, byte)
        else
          @storage[index] = byte
        end
      end
    end
  end
end
