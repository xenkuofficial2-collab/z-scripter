                                                                      
 
                                                                               
                                                                              
                                                                            
                                                        

                                                                               
                                                                           
                                                                                
ENV['USERNAME'] = ENV['USER'] if !ENV.key?('USERNAME') && ENV['USER']

                                                                          
                                                                            
                                                                            
                                                                              
                                                                            
                                                                        
                                                                               
if defined?(System) && System.respond_to?(:data_directory)
  zrgss_app_data = System.data_directory
  zrgss_app_data += '/' unless zrgss_app_data.end_with?('/', '\\')
  %w[AppData APPDATA LOCALAPPDATA].each do |key|
    ENV[key] = zrgss_app_data unless ENV.key?(key)
  end
end
ENV['USERPROFILE'] = ENV['HOME'] if !ENV.key?('USERPROFILE') && ENV['HOME']

unless defined?(DL)
  module DL
    TYPE_VOID = 0
    TYPE_INT = 4
    TYPE_LONG = 5
    SIZEOF_VOIDP = [nil].pack('p').bytesize
    SIZEOF_INT = [0].pack('i!').bytesize

                                                                       
                                                                      
                                                                         
                                                                  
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
      "\0".b * Integer(size)
    end

                                                                           
                                                                            
                                              
    class CPtr
      RAW_GETBYTE = String.instance_method(:getbyte)
      RAW_SETBYTE = String.instance_method(:setbyte)

      def self.[](address)
        address.is_a?(self) ? address : new(address)
      end

      def self.malloc(size, _free = nil)
        new("\0".b * Integer(size))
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
          @storage = ''.b
          @offset = offset
        else
          @storage = "\0".b * Integer(size || 0)
          @offset = offset
        end
      end

                                                                        
      def [](index, length = nil)
        raise TypeError, 'unmanaged pointer byte access is unsupported' if @address_token
        return RAW_GETBYTE.bind_call(@storage, @offset + Integer(index)) || 0 if length.nil?
        start = @offset + Integer(index)
        length = Integer(length)
        raise IndexError, 'CPtr read outside its buffer' if start.negative? || length.negative? || start + length > @storage.bytesize
        @storage.byteslice(start, length).b
      end

                                                                        
      def []=(index, value, *rest)
        raise TypeError, 'unmanaged pointer byte access is unsupported' if @address_token
        return RAW_SETBYTE.bind_call(@storage, @offset + Integer(index), Integer(value)) if rest.empty?
        start = @offset + Integer(index)
        length = Integer(value)
        raise IndexError, 'CPtr write outside its buffer' if start.negative? || length.negative? || start + length > @storage.bytesize
        bytes = String(rest[0]).b.byteslice(0, length).ljust(length, "\0".b)
        bytes.each_byte.with_index { |byte, at| RAW_SETBYTE.bind_call(@storage, start + at, byte) }
        rest[0]
      end

      def size
        @address_token ? 0 : [@storage.bytesize - @offset, 0].max
      end

                                                                           
                                                              
      def to_s(length = nil)
        return self[0, Integer(length)] if length
        bytes = self[0, size]
        bytes.byteslice(0, bytes.index("\0".b) || bytes.bytesize)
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
          return ZRGSS_Win32Compat::RAW_PACK.bind_call([@storage], 'p').unpack1('J') + @offset
        end
        @storage.byteslice(@offset..-1)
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
    end
  end
end
