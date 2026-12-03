# -*- coding: utf-8 -*-
                                                                       
                                                                           
                                                                         
                                                                           
                                                                     
                                                            
 
                                                           
                                                                   
                                                                        
                                                                        
                                                                           
                                                                        
                                

begin
  require "fiddle"
rescue LoadError
end

module ZRGSS_Win32Compat
  NATIVE_INPUT_PRESS = Input.method(:press?)
                                                                      
                                    
  if Input.respond_to?(:__zrgss_win32_state__, true)
    WIN32_STATE = Input.method(:__zrgss_win32_state__)
  end
                                                                          
  NATIVE_LAUNCH = System.method(:launch) if defined?(System) && System.respond_to?(:launch)
                                                                
  RAW_PACK = Array.instance_method(:pack)
                                                                        
                                                  
  if defined?(MiniFFI) && MiniFFI.respond_to?(:__zrgss_write_string__, true)
    STRING_WRITER = MiniFFI.method(:__zrgss_write_string__)
  end
                                                                         
                              
  UPTIME = System.method(:uptime) if defined?(System) && System.respond_to?(:uptime)
  CLOCK_ORIGIN = Time.now

  HAS_ENCODING = defined?(::Encoding) ? true : false
  HAS_BYTE_METHODS = "".respond_to?(:getbyte)
  RAW_GETBYTE = HAS_BYTE_METHODS ? String.instance_method(:getbyte) : nil
  RAW_SETBYTE = HAS_BYTE_METHODS ? String.instance_method(:setbyte) : nil
  RAW_STRING_AREF = String.instance_method(:[])
  RAW_STRING_ASET = String.instance_method(:[]=)
                                                                         
                                                
  CONST_INHERIT_FLAG = Module.instance_method(:const_defined?).arity != 1
  POINTER_FORMAT = [nil].pack("p").size == 8 ? "Q" : "L"
  ENCODING_ERROR = HAS_ENCODING ? ::EncodingError : Class.new(StandardError)

  UTF8_BOM = [0xEF, 0xBB, 0xBF].pack("C*").freeze
  REPLACEMENT_BYTES = [0xEF, 0xBF, 0xBD].pack("C*").freeze
  REPLACEMENT_CHARACTER = [0xFFFD].pack("U").freeze
  UTF16_BOMS = { [0xFF, 0xFE].pack("C*") => :le, [0xFE, 0xFF].pack("C*") => :be }.freeze
  UTF16_BOM_FOR = { :le => [0xFF, 0xFE].pack("C*"), :be => [0xFE, 0xFF].pack("C*") }.freeze
                                                                                      
  DATA_FOLDERS = [0x05, 0x1a, 0x1c, 0x23, 0x28, 0x2e].freeze
                                                   
  MAX_PATH = 260

                                                                            
                   
  UTF8_VALID = /\A(?:[\x00-\x7F]|[\xC2-\xDF][\x80-\xBF]|\xE0[\xA0-\xBF][\x80-\xBF]|[\xE1-\xEC\xEE\xEF][\x80-\xBF]{2}|\xED[\x80-\x9F][\x80-\xBF]|\xF0[\x90-\xBF][\x80-\xBF]{2}|[\xF1-\xF3][\x80-\xBF]{3}|\xF4[\x80-\x8F][\x80-\xBF]{2})*\z/n
                                                                          
                                                
  UTF8_SCRUB = /((?:[\x00-\x7F]|[\xC2-\xDF][\x80-\xBF]|\xE0[\xA0-\xBF][\x80-\xBF]|[\xE1-\xEC\xEE\xEF][\x80-\xBF]{2}|\xED[\x80-\x9F][\x80-\xBF]|\xF0[\x90-\xBF][\x80-\xBF]{2}|[\xF1-\xF3][\x80-\xBF]{3}|\xF4[\x80-\x8F][\x80-\xBF]{2})+)|\xE0[\xA0-\xBF]|[\xE1-\xEC\xEE\xEF][\x80-\xBF]|\xED[\x80-\x9F]|\xF0[\x90-\xBF][\x80-\xBF]?|[\xF1-\xF3][\x80-\xBF]{1,2}|\xF4[\x80-\x8F][\x80-\xBF]?|[\x00-\xFF]/n

                                                                          
                                                                            
                                                                           
                                                                            
  ICONV_CODE_PAGES = [437, 737, 775, 850, 852, 855, 857, 860, 861, 862, 863, 864, 865, 866, 869, 874, 878,
                      932, 936, 949, 950, 951, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257, 1258, 51932].freeze
  ICONV_NAMES = { 878 => "KOI8-R", 951 => "BIG5-HKSCS" }.freeze
                                                                          
                                                                     
  DBCS_UNITS = {
    932 => '[\x00-\x7F\xA1-\xDF]|[\x81-\x9F\xE0-\xFC][\x40-\x7E\x80-\xFC]',
    936 => '[\x00-\x80]|[\x81-\xFE][\x40-\x7E\x80-\xFE]',
    949 => '[\x00-\x80]|[\x81-\xFE][\x41-\x5A\x61-\x7A\x81-\xFE]',
    950 => '[\x00-\x7F]|[\xA1-\xFE][\x40-\x7E\xA1-\xFE]',
    951 => '[\x00-\x7F]|[\xA1-\xFE][\x40-\x7E\xA1-\xFE]',
    51932 => '[\x00-\x7F]|\x8E[\xA1-\xFE]|\x8F[\xA1-\xFE]{2}|[\xA1-\xFE]{2}'
  }.freeze
                                                                           
                                           
  STRONG_PIN_LIMIT = 256

                                                                          
  class FallbackLock
    def synchronize
      yield
    end
  end

  @pinned = {}
  @holders = {}
  @strong = []
  @prune_at = 1024
  @unowned_logged = {}
  @iconv = {}
  @native_converters = {}
  @code_page_patterns = {}

                                              
  class << self
                                         
    def binary(string)
      copy = String.new(string)
      copy.force_encoding(Encoding::ASCII_8BIT) if HAS_ENCODING
      copy
    end

                                      
    def byteslice(string, start, length)
      if !HAS_ENCODING || string.encoding == Encoding::ASCII_8BIT || string.ascii_only?
        string[start, length]
      else
        binary(string)[start, length]
      end
    end

                                                                            
                                                                          
                                          
    def byte_at(string, index)
      if string.is_a?(String)
        return RAW_GETBYTE.bind(string).call(index) if RAW_GETBYTE
        return RAW_STRING_AREF.bind(string).call(index)
      end
      HAS_BYTE_METHODS ? string.getbyte(index) : string[index]
    end

                                                                           
                                                
    def store_byte(target, index, byte)
      if target.is_a?(String)
        return RAW_SETBYTE.bind(target).call(index, byte) if RAW_SETBYTE
        return RAW_STRING_ASET.bind(target).call(index, byte)
      end
      if HAS_BYTE_METHODS || !target.is_a?(String)
        target.setbyte(index, byte)
      else
        target[index] = byte
      end
    end

                                                                        
                                                                         
    def zstrip(bytes)
      bytes.sub(/\A[\x00\x09-\x0D\x20]+/n, "").sub(/[\x00\x09-\x0D\x20]+\z/n, "")
    end

    def le32(value)
      [value & 0xffffffff].pack("V")
    end

    def le64(value)
      [value & 0xffffffff, (value >> 32) & 0xffffffff].pack("VV")
    end

    def read_le32(bytes, offset = 0)
      binary(bytes)[offset, 4].to_s.unpack("V")[0]
    end

    def read_le64(bytes, offset = 0)
      low, high = binary(bytes)[offset, 8].to_s.unpack("VV")
      low && high ? low + (high << 32) : nil
    end

    def clamp(value, low, high)
      value < low ? low : value > high ? high : value
    end

                                               
    def try_string(value)
      return value if value.is_a?(String)
      return nil unless value.respond_to?(:to_str)
      converted = value.to_str
      raise TypeError, "can't convert #{value.class} to String" unless converted.is_a?(String)
      converted
    end

    def try_integer(value)
      return value if value.is_a?(Integer)
      return nil unless value.respond_to?(:to_int)
      converted = value.to_int
      raise TypeError, "can't convert #{value.class} to Integer" unless converted.is_a?(Integer)
      converted
    end

                                                                    
    def own_const?(scope, name)
      CONST_INHERIT_FLAG ? scope.const_defined?(name, false) : scope.const_defined?(name)
    end

    def own_const(scope, name)
      CONST_INHERIT_FLAG ? scope.const_get(name, false) : scope.const_get(name)
    end

    def own_constants(scope)
      return scope.constants(false) if CONST_INHERIT_FLAG
      scope.constants.select { |constant| scope.const_defined?(constant) }
    end

                                                                     
    def utf8_text(*parts)
      parts.map { |part| part.is_a?(Integer) ? [part].pack("U") : part }.join
    end

    def utf8_valid?(bytes)
      UTF8_VALID =~ binary(bytes) ? true : false
    end

                                                                       
    def utf8_scrub_bytes(bytes)
      bytes = binary(bytes)
      return bytes if UTF8_VALID =~ bytes
      bytes.gsub(UTF8_SCRUB) { $1 || REPLACEMENT_BYTES }
    end

                                                
    def utf8_string(bytes)
      string = binary(bytes)
      string.force_encoding(Encoding::UTF_8) if HAS_ENCODING
      string
    end

                                                                           
    def scrub(string)
      return string.dup if string.valid_encoding?
      if string.encoding == Encoding::UTF_8
        return string.encode(Encoding::UTF_16LE, :invalid => :replace).encode(Encoding::UTF_8)
      end
      replacement = "?".encode(string.encoding)
      result = String.new.force_encoding(string.encoding)
      string.each_char { |char| result << (char.valid_encoding? ? char : replacement) }
      result
    rescue ENCODING_ERROR
      utf8_string(utf8_scrub_bytes(string))
    end

                                                                        
                                                                            
                                                              
    def utf16_codepoints(bytes, order)
      bytes = binary(bytes)
      units = bytes.unpack(order == :be ? "n*" : "v*")
      result = []
      index = 0
      dangling = false
      while index < units.size
        unit = units[index]
        dangling = false
        if unit >= 0xD800 && unit <= 0xDBFF
          following = units[index + 1]
          if following && following >= 0xDC00 && following <= 0xDFFF
            result << (0x10000 + ((unit - 0xD800) << 10) + (following - 0xDC00))
            index += 2
            next
          end
          result << nil
          dangling = following.nil?
        elsif unit >= 0xDC00 && unit <= 0xDFFF
          result << nil
        else
          result << unit
        end
        index += 1
      end
      result << nil if bytes.size.odd? && !dangling
      result
    end

    def utf8_from_codepoints(codepoints)
      codepoints.map { |code| code || 0xFFFD }.pack("U*")
    end

    def utf16_from_codepoints(codepoints, order)
      units = []
      codepoints.each do |code|
        code ||= 0xFFFD
        if code > 0xFFFF
          code -= 0x10000
          units << (0xD800 | (code >> 10)) << (0xDC00 | (code & 0x3FF))
        else
          units << code
        end
      end
      units.pack(order == :be ? "n*" : "v*")
    end

                                                                     
                                          
    def decode_utf16(bytes, order)
      if HAS_ENCODING
        encoding = order == :be ? Encoding::UTF_16BE : Encoding::UTF_16LE
        return binary(bytes).force_encoding(encoding).encode(Encoding::UTF_8, :invalid => :replace, :undef => :replace)
      end
      utf8_from_codepoints(utf16_codepoints(bytes, order))
    end

                                 
    def encode_utf16(string, order)
      if HAS_ENCODING
        encoding = order == :be ? Encoding::UTF_16BE : Encoding::UTF_16LE
        return binary(string.encode(encoding, :invalid => :replace, :undef => :replace))
      end
      utf16_from_codepoints(utf8_scrub_bytes(string).unpack("U*"), order)
    end

                                      
    def wide_bytes(value)
      return binary(text(value).encode(Encoding::UTF_16LE)) if HAS_ENCODING
      utf16_from_codepoints(text(value).unpack("U*"), :le)
    end

                                                                            
    def utf8_copy(string)
      HAS_ENCODING ? string.encode(Encoding::UTF_8) : string.dup
    end

                                                                            
                                                  
    def iconv_name(page)
      ICONV_NAMES[page] || "CP#{page}"
    end

    def iconv_available?(page)
      return @iconv[page] if @iconv.key?(page)
      @iconv[page] = begin
        require "iconv" unless defined?(::Iconv)
        ::Iconv.new("UTF-8", iconv_name(page)).close
        ::Iconv.new(iconv_name(page), "UTF-8").close
        true
      rescue LoadError, StandardError
        false
      end
    end

                                                                          
    def iconv_convert(to, from, bytes)
      binary(::Iconv.conv(to, from, binary(bytes)))
    rescue StandardError
      nil
    end

                                                                       
    def native_converter?(encoding)
      return @native_converters[encoding] if @native_converters.key?(encoding)
      @native_converters[encoding] = begin
        Encoding::Converter.new(encoding, Encoding::UTF_16LE)
        Encoding::Converter.new(Encoding::UTF_16LE, encoding)
        true
      rescue ENCODING_ERROR
        false
      end
    end

                                                                          
    def code_page_patterns(page)
      unit = DBCS_UNITS[page]
      return nil unless unit
      @code_page_patterns[page] ||= [Regexp.new("\\A(?:#{unit})*\\z", nil, "n"),
                                     Regexp.new("(#{unit})|[\\x00-\\xFF]", nil, "n")]
    end

                                                              
    def code_page_valid?(bytes, page)
      bytes = binary(bytes)
      return utf8_valid?(bytes) if page == 65001
      patterns = code_page_patterns(page)
      patterns ? (patterns[0] =~ bytes ? true : false) : true
    end

                                                                            
                                                                     
    def decode_code_page(bytes, page)
      bytes = binary(bytes)
      return utf8_scrub_bytes(bytes) if page == 65001
      name = iconv_name(page)
      if code_page_valid?(bytes, page)
        whole = iconv_convert("UTF-8", name, bytes)
        return whole if whole
      end
      patterns = code_page_patterns(page)
      decoded = binary("")
      if patterns
        bytes.scan(patterns[1]) do |groups|
          converted = groups[0] && iconv_convert("UTF-8", name, groups[0])
          decoded << (converted || REPLACEMENT_BYTES)
        end
      else
        bytes.each_byte { |byte| decoded << (iconv_convert("UTF-8", name, byte.chr) || REPLACEMENT_BYTES) }
      end
      decoded
    end

                                                                      
                                                                  
    def encode_code_page(bytes, page, replacement)
      codepoints = utf16_codepoints(bytes, :le)
      return [!codepoints.include?(nil), binary(utf8_from_codepoints(codepoints))] if page == 65001
      replacement = binary(code_page_valid?(replacement, page) ? replacement : "?")
      name = iconv_name(page)
      unless codepoints.include?(nil)
        whole = iconv_convert(name, "UTF-8", utf8_from_codepoints(codepoints))
        return [true, whole] if whole
      end
      encoded = binary("")
      codepoints.each do |code|
        converted = code && iconv_convert(name, "UTF-8", [code].pack("U"))
        encoded << (converted || replacement)
      end
      [false, encoded]
    end

                                                               
    def cp932_text(bytes)
      return nil unless code_page_valid?(bytes, 932) && iconv_available?(932)
      iconv_convert("UTF-8", "CP932", bytes)
    end

                                                       
    def new_lock
      unless defined?(::Mutex)
        begin
          require "thread"
        rescue LoadError
        end
      end
      defined?(::Mutex) ? ::Mutex.new : FallbackLock.new
    end

                                                
    def uptime_seconds
      defined?(UPTIME) ? UPTIME.call.to_f : Time.now - CLOCK_ORIGIN
    end
  end

  class << self
    def write_buffer(buffer, bytes, offset = 0)
                                                                             
                                                                             
                                   
      if buffer.is_a?(String)
        if offset < 0 || offset + bytes.bytesize > buffer.bytesize
          raise IndexError, "Win32 output exceeds owned String buffer"
        end
        return STRING_WRITER.call(buffer, bytes, offset) if defined?(STRING_WRITER)
      end
      index = 0
      bytes.each_byte do |byte|
        store_byte(buffer, offset + index, byte)
        index += 1
      end
      bytes
    end

                                                                             
                                                                            
                                                                            
                                                                        
                                                                            
                                                                             
                    
    def pin_pointers(items)
      items.each do |item|
        next unless item.is_a?(String)
        address = pointer_address(item)
        next if address.zero?
        holder = pin_holder(item)
        [address, address & 0xffffffff].each { |key| @pinned[key] = holder unless @pinned[key].equal?(holder) }
      end
      prune_pinned if @pinned.size > @prune_at
    end

    def pointer_address(string)
      RAW_PACK.bind([string]).call("p").unpack(POINTER_FORMAT)[0]
    end

                                                                         
                                                                             
                                                                          
    def pin_holder(item)
      holder = @holders[item.object_id]
      return holder if holder && holder[1]
      holder = [item.object_id, true, nil]
      begin
        ObjectSpace.define_finalizer(item, release_proc(holder))
      rescue StandardError
                                                                           
                                         
        holder[2] = item
        @strong << holder
        if @strong.size > STRONG_PIN_LIMIT
          released = @strong.shift
          released[1] = false
          released[2] = nil
        end
      end
      @holders[item.object_id] = holder
    end

                                                                       
    def release_proc(holder)
      proc { |_id| holder[1] = false }
    end

    def prune_pinned
      @pinned.delete_if { |_key, holder| !holder[1] }
      @holders.delete_if { |_id, holder| !holder[1] }
      @prune_at = [@pinned.size * 2, 1024].max
    end

    def pinned_string(holder)
      return nil unless holder && holder[1]
      return holder[2] if holder[2]
      item = begin
        ObjectSpace._id2ref(holder[0])
      rescue RangeError
        nil
      end
      item.is_a?(String) && holder[1] ? item : nil
    end

                                                                           
                                                                           
    def owned_region(value)
      return [value, 0] if value.is_a?(String)
      return nil unless value.is_a?(Integer) && value != 0
      key = value < 0 && value >= -0x80000000 ? value + 0x100000000 : value
      exact = pinned_string(@pinned[key])
      return [exact, 0] if exact
      wide = key > 0xffffffff
      @pinned.each do |base, holder|
        next unless (base > 0xffffffff) == wide && key > base
        item = pinned_string(holder)
        next unless item && key < base + item.bytesize
        return [item, key - base]
      end
      nil
    end

    def mutable_buffer(value)
      return value if value.is_a?(String) || value.respond_to?(:setbyte)
      region = owned_region(value)
      region[0] if region && region[1] == 0
    end

                                                                            
                                                                      
    def output_region(value)
      return owned_region(value) if value.is_a?(Integer)
      buffer = mutable_buffer(value)
      [buffer, 0] if buffer
    end

    def log_unowned(api, value)
      return if @unowned_logged[api]
      @unowned_logged[api] = true
      System.puts("[ZRGSS Win32] #{api}: ignored address #{value.inspect} not owned by a Ruby String")
    end

    def copy_to_buffer(buffer, value, capacity, double_nul = false)
      capacity = capacity.to_i
      return 0 if capacity <= 0
      buffer = mutable_buffer(buffer)
      return 0 unless buffer

      reserve = double_nul ? 2 : 1
      bytes = binary(value.to_s)[0, [capacity - reserve, 0].max] || ""
      terminators = [reserve, capacity - bytes.size].min
      write_buffer(buffer, bytes + ("\0" * terminators))
      bytes.size
    end

                                                                            
                                                                          
                                                                            
    def c_string(value)
      return nil if value.nil? || value == 0
      if value.is_a?(Integer)
        region = owned_region(value)
        return binary(value.to_s) unless region
        bytes = binary(region[0])[region[1], region[0].bytesize - region[1]] || ""
      else
        bytes = binary(value.to_s)
      end
      bytes[0, bytes.index("\0") || bytes.size]
    end

    def c_strings(args, *indexes)
      indexes.map { |index| c_string(args[index]) }
    end

                                                                      
                                                                            
                                     
    def ansi_text(value)
      bytes = binary(value.to_s)
      unless HAS_ENCODING
        return bytes if utf8_valid?(bytes)
        return cp932_text(bytes) || utf8_scrub_bytes(bytes)
      end
      utf8 = bytes.dup.force_encoding(Encoding::UTF_8)
      return utf8 if utf8.valid_encoding?
      begin
        sjis = bytes.dup.force_encoding(Encoding::Windows_31J)
        sjis.valid_encoding? ? sjis.encode(Encoding::UTF_8) : scrub(utf8)
      rescue ENCODING_ERROR
        scrub(utf8)
      end
    end

                                                                            
                                                                            
                                                                           
                                                                            
                                                               
    def host_path(path)
      raw = c_string(path).to_s
      translated = raw.tr("\\", "/")
      return translated if raw == translated || File.exist?(translated) || File.directory?(File.dirname(translated))
      folder = raw[0, raw.rindex("\\")]
      File.exist?(raw) || (!folder.empty? && File.directory?(folder)) ? raw : translated
    rescue ArgumentError
      translated
    end

                                                                               
                                                                                 
    def text(value)
      string = value.to_s
      return utf8_valid?(string) ? string : utf8_scrub_bytes(string) unless HAS_ENCODING
      string = string.dup.force_encoding(Encoding::UTF_8) if string.encoding == Encoding::ASCII_8BIT
      string.valid_encoding? ? string : scrub(string)
    end

    def wide_string(value)
      return nil if value.nil?
      value = mutable_buffer(value)
      return nil unless value
      bytes = binary(value.to_s)
      terminator = nil
      0.step(bytes.size - 2, 2) do |index|
        if byte_at(bytes, index) == 0 && byte_at(bytes, index + 1) == 0
          terminator = index
          break
        end
      end
      decode_utf16(bytes[0, terminator || bytes.size], :le)
    end

    def copy_to_wide_buffer(buffer, value, capacity, double_nul = false)
      capacity = capacity.to_i
      return 0 if capacity <= 0
      buffer = mutable_buffer(buffer)
      return 0 unless buffer

      reserve = double_nul ? 2 : 1
      encoded = wide_bytes(value)
      byte_limit = [capacity - reserve, 0].max * 2
      encoded = encoded[0, byte_limit] || ""
      encoded = encoded[0, encoded.size & ~1]
      terminators = [reserve, capacity - encoded.size / 2].min
      write_buffer(buffer, encoded + ("\0" * terminators * 2))
      encoded.size / 2
    end

                                                                          
                                                                            
                                                                     
    def copy_environment(buffer, value, capacity, wide)
      unit = wide ? 2 : 1
      encoded = wide ? wide_bytes(value) : binary(value.to_s)
      length = encoded.size / unit
      return length + 1 if capacity.to_i <= length
      buffer = mutable_buffer(buffer)
      return 0 unless buffer
      write_buffer(buffer, encoded + ("\0" * unit))
      length
    end

                                                                                     
    def set_environment(name, value)
      return 0 if name.nil? || name.empty? || name.include?("=")
      if value.nil?
        ENV.delete(name)
      else
        ENV[name] = value
      end
      1
    rescue ArgumentError, Errno::EINVAL
      0
    end

                                                                            
                                                                       
                                                            
                                                                    
                                                                         
                                                           
                                                                                
                                                                      
                                                                         
                         
    def module_file_names
      name = defined?(CFG) ? CFG.to_hash["execName"] : nil
      name = "Game" unless name.is_a?(String) && !name.empty?
      [File.join(Dir.pwd, name + ".exe"), "./" + name + ".exe"]
    end

    def copy_module_file_name(buffer, capacity, wide)
      capacity = capacity.to_i
      return 0 if capacity <= 0
      buffer = mutable_buffer(buffer)
      return 0 unless buffer
      unit = wide ? 2 : 1
      encoded = module_file_names.map { |path| wide ? wide_bytes(path) : binary(path) }
      fitting = encoded.find { |path| path.size / unit < capacity }
      if fitting
        write_buffer(buffer, fitting + ("\0" * unit))
        fitting.size / unit
      else
        write_buffer(buffer, encoded[0][0, (capacity - 1) * unit] + ("\0" * unit))
        capacity
      end
    end

                                                                              
                                                                           
                            

                                                                    
    def ini_lines(target)
      bytes = binary(File.open(target, "rb") { |file| file.read })
      order = UTF16_BOMS[bytes[0, 2]]
      bytes = binary(decode_utf16(bytes[2, bytes.size - 2], order)) if order
      lines = []
      bytes.each_line { |line| lines << line }
      [lines, order]
    end

    def ini_store(target, lines, order)
      bytes = lines.map { |line| binary(line) }.join
      if order
                                                                 
        if utf8_valid?(bytes)
          text = utf8_string(bytes)
        else
          parts = []
          bytes.each_line { |line| parts << ansi_text(line) }
          text = parts.join
        end
        bytes = UTF16_BOM_FOR[order] + encode_utf16(text, order)
      end
      File.open(target, "wb") { |file| file.write(bytes) }
    end

    def ini_section(line, index)
      text = zstrip(binary(line))
      text = zstrip(text[3, text.size]) if index.zero? && text.start_with?(UTF8_BOM)
      match = /\A\[([^\]]*)\]/n.match(text)
      match && zstrip(match[1])
    end

    def ini_entries(path)
      sections = {}
      section_names = []
      current = nil
      ini_lines(host_path(path))[0].each_with_index do |line, index|
        section = ini_section(line, index)
        if section
          current = (sections[section.downcase] ||= { :name => section, :values => {}, :keys => [] })
          section_names << section unless section_names.any? { |item| item.casecmp(section) == 0 }
          next
        end
        text = zstrip(binary(line))
        next if text.empty? || text.start_with?(";", "#")
        split = text.index("=")
        if current && split
          name = zstrip(text[0, split])
          value = zstrip(text[split + 1, text.size].to_s)
          if value.size >= 2 && ((value.start_with?("\"") && value.end_with?("\"")) ||
              (value.start_with?("'") && value.end_with?("'")))
            value = value[1, value.size - 2]
          end
          normalized = name.downcase
          current[:keys] << name unless current[:values].key?(normalized)
          current[:values][normalized] = value
        end
      end
      [sections, section_names]
    rescue SystemCallError, ArgumentError
      [{}, []]
    end

                                                                 
    def ini_value(path, section, key)
      sections = ini_entries(path)[0]
      values = sections[binary(section.to_s).downcase]
      values && values[:values][binary(key.to_s).downcase]
    end

    def ini_read(path, section, key, default)
      sections, section_names = ini_entries(path)
      return [section_names.join("\0") + "\0", true] if section.nil?

      values = sections[binary(section.to_s).downcase]
      return [(values ? values[:keys] : []).join("\0") + "\0", true] if key.nil?

      value = values && values[:values][binary(key.to_s).downcase]
      [(value.nil? ? binary(default.to_s) : value), false]
    end

                                                                        
                                                                             
                                                                              
                                                                          
                                                                          
    def profile_int(value, default)
      return default.to_i if value.nil? || value.to_s.empty?
      text = binary(value.to_s).sub(/\A[\x00-\x20]+/n, "")
      negative = text.start_with?("-")
      text = text[1, text.size] if text.start_with?("-", "+")
      base = 10
      prefix = /\A0([box])/in.match(text)
      if prefix
        base = { "b" => 2, "o" => 8, "x" => 16 }[prefix[1].downcase]
        text = text[2, text.size]
      end
      result = 0
      text.each_byte do |byte|
        char = byte.chr
        digit = char.to_i(36)
        break if digit >= base || (digit.zero? && char != "0")
        result = (result * base + digit) & 0xffffffff
      end
      result = (-result) & 0xffffffff if negative
      result >= 0x80000000 ? result - 0x100000000 : result
    end

    def ini_write(path, section, key, value)
                                                                       
      return 0 if section.nil?
      target = host_path(path)
      lines, order = File.file?(target) ? ini_lines(target) : [[], nil]
      terminated = lines.find { |line| line.end_with?("\n") }
      newline = terminated && terminated.end_with?("\r\n") ? "\r\n" : "\n"
      section_name = binary(section.to_s)
      section_start = nil
      section_end = lines.size
      lines.each_with_index do |line, index|
        name = ini_section(line, index)
        next unless name
        if section_start
          section_end = index
          break
        elsif name.casecmp(section_name) == 0
          section_start = index
        end
      end
      changed = false
      if key.nil?
                                               
        if section_start
          lines.slice!(section_start...section_end)
          changed = true
        end
      elsif section_start
        key_name = binary(key.to_s)
        key_index = ((section_start + 1)...section_end).find do |position|
          candidate = binary(lines[position])
          split = candidate.index("=")
          split && !zstrip(candidate).start_with?(";", "#") && zstrip(candidate[0, split]).casecmp(key_name) == 0
        end
        if value.nil?
          if key_index
            lines.delete_at(key_index)
            changed = true
          end
        elsif key_index
          existing = lines[key_index]
          ending = existing.end_with?("\r\n") ? "\r\n" : existing.end_with?("\n") ? "\n" : ""
          lines[key_index] = key_name + "=" + binary(value.to_s) + ending
          changed = true
        else
                                                                               
          insert = section_end
          insert -= 1 while insert > section_start + 1 && zstrip(binary(lines[insert - 1])).empty?
          lines[insert - 1] = lines[insert - 1] + newline unless lines[insert - 1].end_with?("\n")
          lines.insert(insert, key_name + "=" + binary(value.to_s) + newline)
          changed = true
        end
      elsif !value.nil?
        lines[-1] = lines[-1] + newline unless lines.empty? || lines[-1].end_with?("\n")
        lines << ("[" + section_name + "]" + newline) << (binary(key.to_s) + "=" + binary(value.to_s) + newline)
        changed = true
      end
      ini_store(target, lines, order) if changed
      1
    rescue SystemCallError, ArgumentError
      0
    end

                                                                             
                                                                               
                                                                     
                                                                            
                                    
    def move_memory(destination, source, length)
      length = length.to_i
      return 0 if length <= 0
      target = owned_region(destination)
      origin = owned_region(source)
      unless target && origin
        log_unowned("RtlMoveMemory", target ? source : destination)
        return 0
      end
      count = [length, origin[0].bytesize - origin[1], target[0].bytesize - target[1]].min
      return 0 if count <= 0
      write_buffer(target[0], byteslice(origin[0], origin[1], count), target[1])
      0
    end

                                                                         
                                                                            
                                                                              
                                                                
    def code_page(value)
      page = value.to_i
      if HAS_ENCODING
        return Encoding::UTF_8 if [0, 1, 3, 65001].include?(page)
        encoding = begin
          Encoding.find("CP#{page}")
        rescue ArgumentError
          nil
        end
        return nil if encoding && encoding.dummy?
        return encoding if encoding && native_converter?(encoding)
      elsif [0, 1, 3, 65001].include?(page)
        return 65001
      end
      ICONV_CODE_PAGES.include?(page) && iconv_available?(page) ? page : nil
    end

                                                                            
                                                                         
                                  
    def conversion_input(source, length, unit)
      region = owned_region(source)
      return nil unless region
      bytes = binary(region[0])[region[1], region[0].bytesize - region[1]] || ""
      length = length.to_i
      if length == -1
        terminator = nil
        0.step(bytes.size - unit, unit) do |index|
          next unless bytes[index, unit].count("\0") == unit
          terminator = index
          break
        end
        (bytes[0, terminator || bytes.size] || "") + ("\0" * unit)
      elsif length > 0
        bytes[0, [length * unit, bytes.size].min]
      end
    end

    def copy_converted(buffer, encoded, capacity, unit)
      count = encoded.bytesize / unit
      capacity = capacity.to_i
      return count if capacity.zero?
      return 0 if capacity < 0 || capacity < count                            
      buffer = mutable_buffer(buffer)
      return 0 unless buffer
      write_buffer(buffer, encoded)
      count
    end

    def multi_byte_to_wide(code_page_id, flags, source, length, buffer, capacity)
      encoding = code_page(code_page_id)
      bytes = encoding && conversion_input(source, length, 1)
      return 0 unless bytes
                                                                                 
      strict = (flags.to_i & 0x8) != 0
      if encoding.is_a?(Integer)
        return 0 if strict && !code_page_valid?(bytes, encoding)
        wide = utf16_from_codepoints(decode_code_page(bytes, encoding).unpack("U*"), :le)
      else
        text = bytes.force_encoding(encoding)
        return 0 if strict && !text.valid_encoding?
        wide = binary(text.encode(Encoding::UTF_16LE, :invalid => :replace, :undef => :replace))
      end
      copy_converted(buffer, wide, capacity, 2)
    rescue ENCODING_ERROR
      0
    end

    def wide_to_multi_byte(code_page_id, _flags, source, length, buffer, capacity, default_char, used_default)
      encoding = code_page(code_page_id)
      bytes = encoding && conversion_input(source, length, 2)
      return 0 unless bytes
                                                                      
      present = lambda { |value| !value.nil? && value != 0 }
      return 0 if code_page_id.to_i == 65001 && (present.call(default_char) || present.call(used_default))
      region = present.call(default_char) && owned_region(default_char)
      replacement = region ? byteslice(binary(region[0]), region[1], 1).to_s : ""
      replacement = "?" if replacement.empty? || replacement == "\0"
      if encoding.is_a?(Integer)
        strict, encoded = encode_code_page(bytes, encoding, replacement)
      else
        text = bytes.force_encoding(Encoding::UTF_16LE)
        replacement = replacement.dup.force_encoding(encoding)
        replacement = "?".encode(encoding) unless replacement.valid_encoding?
        replacement = REPLACEMENT_CHARACTER if encoding == Encoding::UTF_8                      
        strict = begin
          text.encode(encoding)
        rescue ENCODING_ERROR
          nil
        end
        encoded = binary(strict || text.encode(encoding, :invalid => :replace, :undef => :replace, :replace => replacement))
      end
      result = copy_converted(buffer, encoded, capacity, 1)
      if result > 0 && present.call(used_default) && (flag = mutable_buffer(used_default)) && flag.bytesize >= 4
        write_buffer(flag, le32(strict ? 0 : 1))
      end
      result
    rescue ENCODING_ERROR
      0
    end

                                                                       
                                                                        
                                                                   
    def tick_milliseconds
      (uptime_seconds * 1000).floor
    end

    def performance_ticks
      (uptime_seconds * 10_000_000).floor
    end

                                                                          
                                                                        
    def write_large_integer(buffer, value)
      buffer, offset = output_region(buffer)
      return 0 unless buffer.is_a?(String) && buffer.bytesize >= offset + 8
      write_buffer(buffer, le64(value), offset)
      1
    end

                                                                          
                                                                            
                                                                             
                                                                        
                                                                         
    def special_folder(csidl)
      return nil unless csidl.is_a?(Integer) && DATA_FOLDERS.include?(csidl & 0xff)
      return nil unless defined?(System) && System.respond_to?(:data_directory)
      directory = System.data_directory.to_s
      return nil if directory.empty?
      directory.end_with?("/", "\\") ? directory : directory + "/"
    end

                                                                           
                                                                           
                                                                             
                                             
    def unsupported_status(dll, func)
      library = binary(dll.to_s).sub(/\.dll\z/in, "").downcase
      name = binary(func.to_s).sub(/[AW]\z/n, "")
      case library
      when "advapi32"
        case name
        when /\ARegEnum/n then 259                      
        when /\AReg(Create|Set|Delete|Save|Restore|Replace|Load|Unload|Copy|Rename)/n then 5                      
        when "RegCloseKey" then 6                       
        when /\AReg/n then 2                       
        end
      when "shell32"
        if /\ASH(GetKnownFolder(Path|IDList|Item)|GetFolderLocation|GetSpecialFolderLocation|GetFolderPathAndSubDir|GetDesktopFolder|GetMalloc)\z/n =~ name
          -0x7fffbffb         
        end
      when "ole32"
        -0x7ffbfeac if /\ACo(CreateInstance(Ex)?|GetClassObject)\z/n =~ name                      
      when /\Axinput/n
        1167 if name.start_with?("XInput") && name != "XInputEnable"                             
      when "winmm"
        167 if /\Ajoy/in =~ name                   
      end
    end

                                                                             
                                                                             
                                 
    def shim_class(dll, func)
      library = binary(dll.to_s).sub(/\.dll\z/in, "")
      scope = shim_constant(Win32API_Impl, library)
      return nil unless scope.is_a?(Module)
      name = binary(func.to_s)
      found = shim_constant(scope, name) || shim_constant(scope, name + "A")
      found ||= shim_constant(scope, name[0, name.size - 1]) if /.A\z/n =~ name
      found.is_a?(Class) ? found : nil
    end

    def shim_constant(scope, name)
      return nil if name.empty?
      if /\A[A-Z]\w*\z/n =~ name
        return own_const(scope, name) if own_const?(scope, name)
      end
      symbol = own_constants(scope).find { |constant| constant.to_s.casecmp(name) == 0 }
      symbol && own_const(scope, symbol)
    end

                                                                             
                                                                       
    def install_kernel_ini_api
      ini_path = CFG.to_hash.fetch('execName', 'Game').to_s + '.ini'
      api_methods = [
        [:get_string, lambda { |section, key|
                                                                          
          ZRGSS_Win32Compat.ansi_text(ZRGSS_Win32Compat.ini_read(ini_path, section, key, '').first)
        }],
        [:get_int, lambda { |section, key|
                                                                              
          ZRGSS_Win32Compat.profile_int(ZRGSS_Win32Compat.ini_value(ini_path, section, key), 0)
        }],
        [:set_string, lambda { |section, key, value|
          text = ZRGSS_Win32Compat.try_string(value) || raise(TypeError, 'expected String INI value')
          ZRGSS_Win32Compat.ini_write(ini_path, section, key, text)
        }],
        [:set_int, lambda { |section, key, value|
          integer = ZRGSS_Win32Compat.try_integer(value) || raise(TypeError, 'expected Integer INI value')
          ZRGSS_Win32Compat.ini_write(ini_path, section, key, integer.to_s)
        }]
      ]
      api_methods.each do |pair|
        name = pair[0]
        next if Kernel.respond_to?(name, true) || Kernel.method_defined?(name) || Kernel.private_method_defined?(name)
        Kernel.send(:define_method, name, &pair[1])
        Kernel.send(:module_function, name)
      end
    end

                                                                              
                                                                                
                                               
    def install_virtual_keys
      [[:XBUTTON1, 0x05, nil], [:XBUTTON2, 0x06, nil], [:SNAPSHOT, 0x2C, :PRINTSCREEN],
       [:APPS, 0x5D, :APPLICATION], [:OEM_102, 0xE2, :NONUSBACKSLASH]].each do |name, vkey, scan|
        next if Scancodes::WIN32.key?(name) || Scancodes::WIN32INV.key?(vkey)
        Scancodes::WIN32[name] = vkey
        Scancodes::WIN32INV[vkey] = name
        Scancodes::WIN2SDL[name] = scan if scan
      end
    end
  end

                                                                            
                                                                         
  class ::Array
    unless private_method_defined?(:__zrgss_raw_pack__)
      alias_method :__zrgss_raw_pack__, :pack
      private :__zrgss_raw_pack__

      def pack(*arguments)
        packed = __zrgss_raw_pack__(*arguments)
        template = arguments[0]
        if template.is_a?(String) && (template.include?("p") || template.include?("P"))
          ::ZRGSS_Win32Compat.pin_pointers(self)
        end
        packed
      end
    end
  end

                                                                        
                                                                              
                                                                            
                                                                          
                                          
  module KeyState
    @states = {}
                                                                            
                                                                          
    LOCKS = { 0x14 => 1, 0x90 => 2 }.freeze

    class << self
      def sample(vkey)
        state = (@states[vkey] ||= [false, false, false])
        down = common_keystate(vkey) == 1
        if down && !state[0]
          state[1] = !state[1]
          state[2] = true
        end
        state[0] = down
        if (bit = LOCKS[vkey]) && defined?(WIN32_STATE) && (locks = WIN32_STATE.call(5, 0)) >= 0
          state[1] = locks & bit != 0
        end
        state
      end

      def toggled?(vkey)
        sample(vkey)[1]
      end

      def update
        return if @states.empty?
        @states.each_key { |vkey| sample(vkey) }
                                                                               
        $win32KeyStates = nil
      end

                                                                            
      def key_state(vkey)
        state = sample(vkey)
        (state[0] ? -0x80 : 0) | (state[1] ? 1 : 0)
      end

      def async_key_state(vkey)
        state = sample(vkey)
        pressed = state[2]
        state[2] = false
        (state[0] ? -0x8000 : 0) | (pressed ? 1 : 0)
      end
    end
  end

                                                                          
                                                                     
                                                                             
                                                                
  module Locale
                                                                                                   
                                
    u = lambda { |*parts| ZRGSS_Win32Compat.utf8_text(*parts) }
    TABLE = [
      ["en", [0x0409, "English", "English", "US", { "GB" => 0x0809, "AU" => 0x0C09, "CA" => 0x1009, "NZ" => 0x1409, "IE" => 0x1809, "IN" => 0x4009, "SG" => 0x4809 }]],
      ["ja", [0x0411, "Japanese", u.call(0x65E5, 0x672C, 0x8A9E), "JP", {}]],
      ["ko", [0x0412, "Korean", u.call(0xD55C, 0xAD6D, 0xC5B4), "KR", {}]],
      ["zh", [0x0804, "Chinese", u.call(0x4E2D, 0x6587), "CN", { "TW" => 0x0404, "HK" => 0x0C04, "SG" => 0x1004, "MO" => 0x1404 }]],
      ["fr", [0x040C, "French", u.call("fran", 0xE7, "ais"), "FR", { "BE" => 0x080C, "CA" => 0x0C0C, "CH" => 0x100C }]],
      ["de", [0x0407, "German", "Deutsch", "DE", { "CH" => 0x0807, "AT" => 0x0C07 }]],
      ["es", [0x0C0A, "Spanish", u.call("espa", 0xF1, "ol"), "ES", { "MX" => 0x080A, "AR" => 0x2C0A, "US" => 0x540A }]],
      ["it", [0x0410, "Italian", "italiano", "IT", { "CH" => 0x0810 }]],
      ["pt", [0x0416, "Portuguese", u.call("portugu", 0xEA, "s"), "BR", { "PT" => 0x0816 }]],
      ["ru", [0x0419, "Russian", u.call(0x0440, 0x0443, 0x0441, 0x0441, 0x043A, 0x0438, 0x0439), "RU", {}]],
      ["pl", [0x0415, "Polish", "polski", "PL", {}]], ["nl", [0x0413, "Dutch", "Nederlands", "NL", { "BE" => 0x0813 }]],
      ["sv", [0x041D, "Swedish", "svenska", "SE", {}]], ["da", [0x0406, "Danish", "dansk", "DK", {}]],
      ["nb", [0x0414, "Norwegian", "norsk", "NO", {}]], ["fi", [0x040B, "Finnish", "suomi", "FI", {}]],
      ["tr", [0x041F, "Turkish", u.call("T", 0xFC, "rk", 0xE7, "e"), "TR", {}]], ["cs", [0x0405, "Czech", u.call(0x010D, "e", 0x0161, "tina"), "CZ", {}]],
      ["hu", [0x040E, "Hungarian", "magyar", "HU", {}]], ["el", [0x0408, "Greek", u.call(0x0395, 0x03BB, 0x03BB, 0x03B7, 0x03BD, 0x03B9, 0x03BA, 0x03AC), "GR", {}]],
      ["uk", [0x0422, "Ukrainian", u.call(0x0443, 0x043A, 0x0440, 0x0430, 0x0457, 0x043D, 0x0441, 0x044C, 0x043A, 0x0430), "UA", {}]],
      ["ro", [0x0418, "Romanian", u.call("rom", 0xE2, "n", 0x0103), "RO", {}]], ["th", [0x041E, "Thai", u.call(0x0E44, 0x0E17, 0x0E22), "TH", {}]],
      ["vi", [0x042A, "Vietnamese", u.call("Ti", 0x1EBF, "ng Vi", 0x1EC7, "t"), "VN", {}]], ["id", [0x0421, "Indonesian", "Indonesia", "ID", {}]],
      ["ms", [0x043E, "Malay", "Melayu", "MY", {}]], ["ar", [0x0401, "Arabic", u.call(0x0627, 0x0644, 0x0639, 0x0631, 0x0628, 0x064A, 0x0629), "SA", {}]],
      ["he", [0x040D, "Hebrew", u.call(0x05E2, 0x05D1, 0x05E8, 0x05D9, 0x05EA), "IL", {}]], ["ca", [0x0403, "Catalan", u.call("catal", 0xE0), "ES", {}]]
    ].freeze
    languages = {}
    ids = {}
    TABLE.each do |language, entry|
      languages[language] = entry
      ids[entry[0]] = [language, entry[3]]
      entry[4].each { |region, id| ids[id] ||= [language, region] }
    end
                                                                                                   
    LANGUAGES = languages.freeze
                                                                             
    ABBREVIATIONS = { 0x0409 => "ENU", 0x0809 => "ENG", 0x0C09 => "ENA", 0x1009 => "ENC", 0x0411 => "JPN", 0x0412 => "KOR",
                      0x0804 => "CHS", 0x0404 => "CHT", 0x0C04 => "ZHH", 0x1004 => "ZHI", 0x040C => "FRA", 0x0C0C => "FRC",
                      0x0407 => "DEU", 0x0C0A => "ESN", 0x080A => "ESM", 0x0410 => "ITA", 0x0416 => "PTB", 0x0816 => "PTG",
                      0x0419 => "RUS", 0x0415 => "PLK", 0x0413 => "NLD", 0x041F => "TRK" }.freeze
    LANGIDS = ids.freeze
    DEFAULT_LOCALES = [0, 0x0400, 0x0800, 0x0C00, 0x1000].freeze

    class << self
                                                                            
      def parse(name)
        parts = name.to_s.split(/[-_.@]/)
        language = parts.shift.to_s.downcase
        language = "nb" if language == "no"
        entry = LANGUAGES[language]
        return nil unless entry
        script = parts.find { |part| part =~ /\A[A-Za-z]{4}\z/ }.to_s.downcase
        region = parts.find { |part| part =~ /\A(?:[A-Za-z]{2}|\d{3})\z/ }
        region = region.upcase if region
        region ||= language == "zh" && script == "hant" ? "TW" : entry[3]
        [language, region]
      end

      def host
        language = defined?(System) && System.respond_to?(:user_language) ? System.user_language : nil
        parse(language) || ["en", "US"]
      rescue StandardError
        ["en", "US"]
      end

      def langid(locale = host)
        entry = LANGUAGES[locale[0]]
        entry[4][locale[1]] || entry[0]
      end

                                                                          
      def for_lcid(lcid)
        lcid = lcid.to_i & 0xffffffff
        return host if DEFAULT_LOCALES.include?(lcid)
        LANGIDS[lcid & 0xffff]
      end

      def name(locale)
        "#{locale[0]}-#{locale[1]}"
      end

                                                                            
      def info(locale, lctype)
        entry = LANGUAGES[locale[0]]
        id = langid(locale)
        case lctype & 0xffff
        when 0x0001 then [format("%04x", id), id]                   
        when 0x0002, 0x1001 then [entry[1], nil]                          
        when 0x0003 then [ABBREVIATIONS[id] || locale[0].upcase + locale[1][0, 1].to_s, nil]                  
        when 0x0004 then [entry[2], nil]                  
        when 0x000B, 0x1004 then ["65001", 65001]                                         
        when 0x0059 then [locale[0], nil]                  
        when 0x005A then [locale[1], nil]                   
        when 0x005C then [name(locale), nil]        
        end
      end

                                                                         
                                                                          
                                                                        
      def copy_info(locale, lctype, buffer, capacity, wide)
        return 0 unless locale
        value, number = info(locale, lctype.to_i)
        return 0 unless value
        capacity = capacity.to_i
        if lctype.to_i & 0x20000000 != 0
          return 0 unless number
          units = wide ? 2 : 4
          return units if capacity.zero?
          target = ZRGSS_Win32Compat.mutable_buffer(buffer)
          return 0 unless capacity >= units && target && target.bytesize >= 4
          ZRGSS_Win32Compat.write_buffer(target, ZRGSS_Win32Compat.le32(number))
          return units
        end
        copy_name(value, buffer, capacity, wide)
      end

      def copy_name(value, buffer, capacity, wide)
        encoded = wide ? ZRGSS_Win32Compat.wide_bytes(value) : ZRGSS_Win32Compat.binary(value)
        units = encoded.size / (wide ? 2 : 1) + 1
        return units if capacity.to_i.zero?
        return 0 if capacity.to_i < units
        written = wide ? ZRGSS_Win32Compat.copy_to_wide_buffer(buffer, value, units) : ZRGSS_Win32Compat.copy_to_buffer(buffer, encoded, units)
        written.zero? && units > 1 ? 0 : units
      end
    end
  end

                                                                      
                                                                      
                                                               
  module KeyboardLayout
    HKL = 0x04090409
                                                                       
                                                                          
    pairs = [
      [0x08, 0x0E], [0x09, 0x0F], [0x0D, 0x1C], [0x10, 0x2A], [0x11, 0x1D], [0x12, 0x38], [0x13, 0x45], [0x14, 0x3A],
      [0x1B, 0x01], [0x20, 0x39], [0x21, 0x49], [0x22, 0x51], [0x23, 0x4F], [0x24, 0x47], [0x25, 0x4B], [0x26, 0x48],
      [0x27, 0x4D], [0x28, 0x50], [0x2C, 0x54], [0x2D, 0x52], [0x2E, 0x53], [0x5B, 0x5B], [0x5C, 0x5C], [0x5D, 0x5D],
      [0x6A, 0x37], [0x6B, 0x4E], [0x6D, 0x4A], [0x6E, 0x53], [0x6F, 0x35], [0x90, 0x45], [0x91, 0x46],
      [0xA0, 0x2A], [0xA1, 0x36], [0xA2, 0x1D], [0xA3, 0x1D], [0xA4, 0x38], [0xA5, 0x38],
      [0xBA, 0x27], [0xBB, 0x0D], [0xBC, 0x33], [0xBD, 0x0C], [0xBE, 0x34], [0xBF, 0x35], [0xC0, 0x29],
      [0xDB, 0x1A], [0xDC, 0x2B], [0xDD, 0x1B], [0xDE, 0x28], [0xE2, 0x56]
    ]
    [["1234567890", 0x02], ["QWERTYUIOP", 0x10], ["ASDFGHJKL", 0x1E], ["ZXCVBNM", 0x2C]].each do |row, first|
      row.unpack("C*").each_with_index { |code, offset| pairs << [code, first + offset] }
    end
    numpad = [0x52, 0x4F, 0x50, 0x51, 0x4B, 0x4C, 0x4D, 0x47, 0x48, 0x49]
    10.times { |digit| pairs << [0x60 + digit, numpad[digit]] }
    12.times { |function| pairs << [0x70 + function, function < 10 ? 0x3B + function : 0x57 + function - 10] }
    SCANCODE_PAIRS = pairs.freeze
    scancodes = {}
    SCANCODE_PAIRS.each { |vkey, scan| scancodes[vkey] = scan }
    SCANCODES = scancodes.freeze
    EXTENDED = [0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x2C, 0x2D, 0x2E, 0x5B, 0x5C, 0x5D, 0x6F, 0xA3, 0xA5].freeze
                                                                             
                                                  
    keys = {}
    SCANCODE_PAIRS.each do |vkey, scan|
      next if EXTENDED.include?(vkey) || vkey.between?(0x60, 0x69) || vkey == 0x6E || vkey.between?(0xA0, 0xA5) || vkey == 0x90
      keys[scan] ||= vkey
    end
    keys.update(0x47 => 0x24, 0x48 => 0x26, 0x49 => 0x21, 0x4B => 0x25, 0x4C => 0x0C, 0x4D => 0x27, 0x4F => 0x23,
                0x50 => 0x28, 0x51 => 0x22, 0x52 => 0x2D, 0x53 => 0x2E, 0x45 => 0x90, 0x56 => 0xE2)
    VIRTUAL_KEYS = keys.freeze
    SIDES = { 0x2A => 0xA0, 0x36 => 0xA1, 0x1D => 0xA2, 0xE01D => 0xA3, 0x38 => 0xA4, 0xE038 => 0xA5 }.freeze
                                                                
    characters = {
      0x20 => [" ", " "], 0xBA => [";", ":"], 0xBB => ["=", "+"], 0xBC => [",", "<"], 0xBD => ["-", "_"],
      0xBE => [".", ">"], 0xBF => ["/", "?"], 0xC0 => ["`", "~"], 0xDB => ["[", "{"], 0xDC => ["\\", "|"],
      0xDD => ["]", "}"], 0xDE => ["'", "\""], 0xE2 => ["\\", "|"],
      0x6A => ["*", "*"], 0x6B => ["+", "+"], 0x6D => ["-", "-"], 0x6E => [".", "."], 0x6F => ["/", "/"],
      0x08 => ["\b", "\b"], 0x09 => ["\t", "\t"], 0x0D => ["\r", "\r"], 0x1B => ["\e", "\e"]
    }
    shifted_digits = ')!@#$%^&*('
    10.times { |digit| characters[0x30 + digit] = [digit.to_s, shifted_digits[digit, 1]] }
    10.times { |digit| characters[0x60 + digit] = [digit.to_s, digit.to_s] }
    CHARACTERS = characters.freeze

    class << self
      def map_virtual_key(code, type)
        code = code.to_i & 0xffff
        case type.to_i
        when 0 then SCANCODES.fetch(code, 0)
        when 1 then VIRTUAL_KEYS.fetch(code, 0)
        when 2
          pair = CHARACTERS[code]
          char = code.between?(0x41, 0x5A) ? code.chr : pair && pair.first
          char ? ZRGSS_Win32Compat.byte_at(char, 0) : 0
        when 3 then SIDES[code] || (code > 0xff ? 0 : VIRTUAL_KEYS.fetch(code, 0))
        when 4
          scan = SCANCODES.fetch(code, 0)
          scan.zero? || !EXTENDED.include?(code) ? scan : 0xE000 | scan
        else 0
        end
      end

                                                                         
                                                                           
                                                                       
      def character(vkey, state)
        vkey = vkey.to_i & 0xff
        bits = state.is_a?(String) ? ZRGSS_Win32Compat.binary(state) : ""
        down = lambda { |key| (ZRGSS_Win32Compat.byte_at(bits, key) || 0) & 0x80 != 0 }
        shift = down.call(0x10) || down.call(0xA0) || down.call(0xA1)
        control = down.call(0x11) || down.call(0xA2) || down.call(0xA3)
        alt = down.call(0x12) || down.call(0xA4) || down.call(0xA5)
        return nil if control && alt
        if vkey.between?(0x41, 0x5A)
          return (vkey - 0x40).chr if control
          upper = shift ^ ((ZRGSS_Win32Compat.byte_at(bits, 0x14) || 0) & 1 != 0)
          return upper ? vkey.chr : (vkey + 0x20).chr
        end
        pair = CHARACTERS[vkey]
        return nil unless pair
        return nil if control && vkey != 0x08 && vkey != 0x0D && vkey != 0x1B
        shift ? pair[1] : pair[0]
      end

      def state_buffer(value)
        region = ZRGSS_Win32Compat.owned_region(value)
        region && ZRGSS_Win32Compat.binary(region[0])[region[1], 256]
      end
    end
  end

                                                                       
                                                                          
                                                                           
                                                                              
  module Joystick
    BUTTONS = [0, 1, 2, 3, 9, 10, 4, 6, 7, 8].freeze                                         
    POV = { [true, false, false, false] => 0, [true, false, false, true] => 4500, [false, false, false, true] => 9000,
            [false, true, false, true] => 13500, [false, true, false, false] => 18000, [false, true, true, false] => 22500,
            [false, false, true, false] => 27000, [true, false, true, false] => 31500 }.freeze

    class << self
                                                                         
      def status(id)
        id = id.to_i
        return 165 unless id.between?(0, 15)
        id.zero? && defined?(WIN32_STATE) && WIN32_STATE.call(4, 0) ? 0 : 167
      end

      def axis(index)
        WIN32_STATE.call(3, index).to_i
      end

      def button(index)
        WIN32_STATE.call(2, index) ? true : false
      end

                                                    
      def sample
        position = lambda { |value| ZRGSS_Win32Compat.clamp(value + 32768, 0, 65535) }
        buttons = 0
        BUTTONS.each_with_index { |sdl_button, bit| buttons |= 1 << bit if button(sdl_button) }
        hat = POV.fetch([button(11), button(12), button(13), button(14)], 0xFFFF)
        [position.call(axis(0)), position.call(axis(1)), ZRGSS_Win32Compat.clamp(32768 + axis(4) - axis(5), 0, 65535),
         position.call(axis(3)), position.call(axis(2)), buttons, buttons.to_s(2).count("1"), hat]
      end

      def caps(wide)
        name = "ZScripter Controller"
        name = if wide
                 (ZRGSS_Win32Compat.wide_bytes(name) + "\0\0").ljust(64, "\0")
               else
                 (ZRGSS_Win32Compat.binary(name) + "\0").ljust(32, "\0")
               end
        empty = "\0" * (wide ? 64 : 32)
                                                                                       
                                                                                                     
        [0, 0].pack("v2") + name + [0, 65535, 0, 65535, 0, 65535, 10, 10, 1000, 0, 65535, 0, 65535, 0, 0, 0x37, 6, 5, 32].pack("V19") +
          empty + "\0" * (wide ? 520 : 260)
      end
    end
  end

  class RGSSLinkerInitialize
    def call(_args)
      1
    end
  end

                                                                          
                                                                         
                                                                             
                                                                           
  class RGSSGetRTPPath
    def initialize(result_type)
      @string_result = result_type.to_s.downcase == 'p'
      @roots = Array(CFG.to_hash['RTP']).select { |path| path.is_a?(String) && !path.empty? }
      @roots = @roots.map { |path| File.expand_path(path.gsub('\\', '/')) }
    end

    def call(args)
      index = args[0].to_i
      path = index > 0 && index <= @roots.length ? @roots[index - 1] : nil
      path = nil unless path && File.directory?(path)
      return @string_result ? '' : 0 unless path
      return path.dup if @string_result
      ZRGSS_Win32Compat.pin_pointers([path])
      ZRGSS_Win32Compat::RAW_PACK.bind([path]).call('p').unpack('L')[0]
    end
  end

  class RGSSGetPathWithRTP
    def call(args)
      value = args[0]
      return '' if value.nil? || value == 0
      return '' if value.is_a?(Integer) && !ZRGSS_Win32Compat.owned_region(value)
      ZRGSS_Win32Compat.c_string(value).to_s
    end
  end

  class InitFmodEx
    def call(_args)
      1
    end
  end

  class FmodSound
    attr_accessor :volume

    def initialize(kind)
      @kind = kind
      @volume = 100
      @looping = true
      @paused = false
      @playing = true
    end

    def set_loop_points(_first, _last)
      self
    end

    def looping=(value)
      @looping = !!value
    end

    def looping?
      @looping
    end

    def pause(value = true)
      @paused = !!value
      nil
    end

    def paused?
      @paused
    end

    def playing?
      @playing && !@paused
    end
  end
end

ZRGSS_Win32Compat.install_virtual_keys

                                                                            
                                         
if defined?(ZRGSS_Win32Compat::WIN32_STATE)
  module ZRGSS_Win32Compat
    module LiveKeyStates
      def self.[](scan)
        scan.is_a?(Integer) && WIN32_STATE.call(0, scan)
      end
    end
  end

  def get_raw_keystates
    ZRGSS_Win32Compat::LiveKeyStates
  end
end

alias zrgss_upstream_common_keystate common_keystate
                                                                                
                                                                          
                                                                            
                                                                           
                                                                                
module ZRGSS_Win32Compat
  BLIZZ_TOUCH_ROLES = [['Up', :UP], ['Down', :DOWN], ['Left', :LEFT], ['Right', :RIGHT],
                       ['Confirm', :RETURN], ['Cancel', :ESCAPE], ['Prevpage', :PAGEUP], ['Nextpage', :PAGEDOWN]].freeze
end

def zrgss_blizz_role_state(vkey)
  return 0 unless defined?(BlizzABS::Control) && defined?(Input)
  control = BlizzABS::Control
  return 0 unless control.const_defined?('CUSTOM_CONTROLS') && control.const_get(:CUSTOM_CONTROLS) == true &&
                  control.const_defined?('DISABLE_DEFAULT') && control.const_get(:DISABLE_DEFAULT) == true
  ZRGSS_Win32Compat::BLIZZ_TOUCH_ROLES.each do |name, standard|
    next unless Input.const_defined?(name)
    keys = Input.const_get(name)
    next unless keys.is_a?(Array) && keys.all? { |key| key.is_a?(Integer) && key > 0 && key < 256 }
    return 1 if keys.include?(vkey) && state_pressed(get_raw_keystates, standard)
  end
  0
end

                                                                            
                                                                                
                                                                          
def zrgss_cidiomar_role_state(vkey)
  return 0 unless defined?(Input) && Input.const_defined?('KEYMAP') && Input.const_defined?('SYM_KEYS') &&
                  Input.const_defined?('DOWN_STATE_MASK') && Input.const_get(:DOWN_STATE_MASK) == 0x80
  keymap, roles = Input.const_get(:KEYMAP), Input.const_get(:SYM_KEYS)
  return 0 unless keymap.is_a?(Hash) && roles.is_a?(Hash) &&
                  keymap[:UP] == 0x26 && keymap[:DOWN] == 0x28 && keymap[:RETURN] == 0x0d
  [:UP, :DOWN, :LEFT, :RIGHT, :B, :C].each do |role|
    return 0 unless Input.const_defined?(role.to_s) && roles[role].is_a?(Array) &&
                    roles[role].equal?(Input.const_get(role)) && !roles[role].empty? &&
                    roles[role].all? { |key| key.is_a?(Integer) && key > 0 && key < 256 }
  end
  [[:UP, :UP], [:DOWN, :DOWN], [:LEFT, :LEFT], [:RIGHT, :RIGHT],
   [:A, :LSHIFT], [:B, :ESCAPE], [:C, :RETURN], [:L, :PAGEUP], [:R, :PAGEDOWN]].each do |role, standard|
    keys = roles[role]
    next unless keys.is_a?(Array) && keys.all? { |key| key.is_a?(Integer) && key > 0 && key < 256 }
    return 1 if keys.include?(vkey) && state_pressed(get_raw_keystates, standard)
  end
  0
end

def common_keystate(vkey)
  button = case Scancodes::WIN32INV[vkey]
  when :LBUTTON then 1
  when :MBUTTON then 2
  when :RBUTTON then 3
  when :XBUTTON1 then 4
  when :XBUTTON2 then 5
  end
  if button
    if defined?(ZRGSS_Win32Compat::WIN32_STATE)
      return ZRGSS_Win32Compat::WIN32_STATE.call(1, button) ? 1 : 0
    end
    native = [nil, Input::MOUSELEFT, Input::MOUSEMIDDLE, Input::MOUSERIGHT][button]
    return native && ZRGSS_Win32Compat::NATIVE_INPUT_PRESS.call(native) ? 1 : 0
  end
  pressed = zrgss_upstream_common_keystate(vkey)
  pressed = zrgss_blizz_role_state(vkey) if pressed.zero?
  pressed = zrgss_cidiomar_role_state(vkey) if pressed.zero?
                                                                              
  if pressed.zero? && Scancodes::WIN32INV[vkey] == :RETURN
    pressed = state_pressed(get_raw_keystates, :KP_ENTER) ? 1 : 0
  end
  pressed
end

module Win32API_Impl
                                                                      
                                                                     
                                                                    
  module XPA_Window
    class LinearWrite
      def call(args)
        return 0 unless args.size == 10 && args.all? { |value| value.is_a?(Integer) }
        destination = ObjectSpace._id2ref(args[0])
        source = ObjectSpace._id2ref(args[5])
        return 0 unless destination.is_a?(Bitmap) && source.is_a?(Bitmap)
        return 0 if destination.disposed? || source.disposed? ||
                    args[3] <= 0 || args[4] <= 0 || args[8] <= 0 || args[9] <= 0
        destination.stretch_blt(Rect.new(*args[1, 4]), source, Rect.new(*args[6, 4]))
        1
      rescue RangeError, TypeError
        0
      end
    end
  end

  module Kernel32
    class GetEnvironmentVariable
      def call(args)
        name = ZRGSS_Win32Compat.c_string(args[0])
        value = name && !name.empty? ? ENV[name] : nil
        return 0 if value.nil?
        ZRGSS_Win32Compat.copy_environment(args[1], value, args[2], false)
      end
    end
    GetEnvironmentVariableA = GetEnvironmentVariable

    class GetEnvironmentVariableW
      def call(args)
        value = ENV[ZRGSS_Win32Compat.wide_string(args[0]).to_s]
        return 0 if value.nil?
        ZRGSS_Win32Compat.copy_environment(args[1], value, args[2], true)
      end
    end

    class SetEnvironmentVariable
      def call(args)
        ZRGSS_Win32Compat.set_environment(
          ZRGSS_Win32Compat.c_string(args[0]),
          ZRGSS_Win32Compat.c_string(args[1])
        )
      end
    end
    SetEnvironmentVariableA = SetEnvironmentVariable

    class SetEnvironmentVariableW
      def call(args)
        ZRGSS_Win32Compat.set_environment(
          ZRGSS_Win32Compat.wide_string(args[0]),
          ZRGSS_Win32Compat.wide_string(args[1])
        )
      end
    end

    class GetPrivateProfileString
      def call(args)
        value, double_nul = ZRGSS_Win32Compat.ini_read(*ZRGSS_Win32Compat.c_strings(args, 5, 0, 1, 2))
        ZRGSS_Win32Compat.copy_to_buffer(args[3], value, args[4], double_nul)
      end
    end
    GetPrivateProfileStringA = GetPrivateProfileString

    class GetPrivateProfileStringW
      def call(args)
        value, double_nul = ZRGSS_Win32Compat.ini_read(
          ZRGSS_Win32Compat.wide_string(args[5]),
          ZRGSS_Win32Compat.wide_string(args[0]),
          ZRGSS_Win32Compat.wide_string(args[1]),
          ZRGSS_Win32Compat.wide_string(args[2])
        )
        ZRGSS_Win32Compat.copy_to_wide_buffer(args[3], value, args[4], double_nul)
      end
    end

    class GetPrivateProfileInt
      def call(args)
        value = ZRGSS_Win32Compat.ini_value(*ZRGSS_Win32Compat.c_strings(args, 3, 0, 1))
        ZRGSS_Win32Compat.profile_int(value, args[2])
      end
    end
    GetPrivateProfileIntA = GetPrivateProfileInt

    class GetPrivateProfileIntW
      def call(args)
        value = ZRGSS_Win32Compat.ini_value(
          ZRGSS_Win32Compat.wide_string(args[3]),
          ZRGSS_Win32Compat.wide_string(args[0]),
          ZRGSS_Win32Compat.wide_string(args[1])
        )
        ZRGSS_Win32Compat.profile_int(value, args[2])
      end
    end

    class WritePrivateProfileString
      def call(args)
        ZRGSS_Win32Compat.ini_write(*ZRGSS_Win32Compat.c_strings(args, 3, 0, 1, 2))
      end
    end
    WritePrivateProfileStringA = WritePrivateProfileString

    class WritePrivateProfileStringW
      def call(args)
        ZRGSS_Win32Compat.ini_write(
          ZRGSS_Win32Compat.wide_string(args[3]),
          ZRGSS_Win32Compat.wide_string(args[0]),
          ZRGSS_Win32Compat.wide_string(args[1]),
          ZRGSS_Win32Compat.wide_string(args[2])
        )
      end
    end

    class GetCommandLine
      def call(_args)
        ([$0] + ARGV).join(" ")
      end
    end

    class GetModuleFileName
      def call(args)
        ZRGSS_Win32Compat.copy_module_file_name(args[1], args[2], false)
      end
    end

    class GetModuleFileNameW
      def call(args)
        ZRGSS_Win32Compat.copy_module_file_name(args[1], args[2], true)
      end
    end

    class GetTickCount
      def call(_args)
        ZRGSS_Win32Compat.tick_milliseconds & 0xffffffff
      end
    end

    class GetTickCount64
      def call(_args)
        ZRGSS_Win32Compat.tick_milliseconds
      end
    end

    class QueryPerformanceCounter
      def call(args)
        ZRGSS_Win32Compat.write_large_integer(args[0], ZRGSS_Win32Compat.performance_ticks)
      end
    end

    class QueryPerformanceFrequency
      def call(args)
        ZRGSS_Win32Compat.write_large_integer(args[0], 10_000_000)
      end
    end

    class MultiByteToWideChar
      def call(args)
        ZRGSS_Win32Compat.multi_byte_to_wide(*args.first(6))
      end
    end

    class WideCharToMultiByte
      def call(args)
        ZRGSS_Win32Compat.wide_to_multi_byte(*args.first(8))
      end
    end

    class RtlMoveMemory
      def call(args)
        ZRGSS_Win32Compat.move_memory(args[0], args[1], args[2])
      end
    end
    RtlCopyMemory = RtlMoveMemory

    class GetUserDefaultLangID
      def call(_args)
        ZRGSS_Win32Compat::Locale.langid
      end
    end
    %w[GetSystemDefaultLangID GetUserDefaultUILanguage GetSystemDefaultUILanguage GetUserDefaultLCID
       GetSystemDefaultLCID GetThreadLocale GetThreadUILanguage].each { |name| const_set(name, GetUserDefaultLangID) }

    class GetACP
      def call(_args)
        65001
      end
    end
    GetOEMCP = GetACP

    class GetLocaleInfo
      def call(args)
        locale = ZRGSS_Win32Compat::Locale.for_lcid(args[0])
        ZRGSS_Win32Compat::Locale.copy_info(locale, args[1], args[2], args[3], false)
      end
    end
    GetLocaleInfoA = GetLocaleInfo

    class GetLocaleInfoW
      def call(args)
        locale = ZRGSS_Win32Compat::Locale.for_lcid(args[0])
        ZRGSS_Win32Compat::Locale.copy_info(locale, args[1], args[2], args[3], true)
      end
    end

                                                                                         
    class GetLocaleInfoEx
      def call(args)
        name = ZRGSS_Win32Compat.wide_string(args[0])
        locale = name.nil? || name.empty? || name.start_with?("!") ? ZRGSS_Win32Compat::Locale.host : ZRGSS_Win32Compat::Locale.parse(name)
        ZRGSS_Win32Compat::Locale.copy_info(locale, args[1], args[2], args[3], true)
      end
    end

    class GetUserDefaultLocaleName
      def call(args)
        locale = ZRGSS_Win32Compat::Locale.host
        ZRGSS_Win32Compat::Locale.copy_name(ZRGSS_Win32Compat::Locale.name(locale), args[0], args[1], true)
      end
    end
    GetSystemDefaultLocaleName = GetUserDefaultLocaleName
  end

  module Ntdll
    RtlMoveMemory = Kernel32::RtlMoveMemory
    RtlCopyMemory = Kernel32::RtlMoveMemory
  end

  module Winmm
    TimeGetTime = Kernel32::GetTickCount

                                                                         
    class TimeBeginPeriod
      def call(_args)
        0
      end
    end
    TimeEndPeriod = TimeBeginPeriod

    class JoyGetNumDevs
      def call(_args)
        16
      end
    end

                                                                           
    class JoyGetPosEx
      def call(args)
        status = ZRGSS_Win32Compat::Joystick.status(args[0])
        return status unless status.zero?
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[1])
        return 165 unless buffer && buffer.bytesize >= 52 && ZRGSS_Win32Compat.read_le32(buffer) == 52
        ZRGSS_Win32Compat.write_buffer(buffer, ZRGSS_Win32Compat::Joystick.sample.insert(5, 0).pack("V9") + [0, 0].pack("V2"), 8)
        0
      end
    end

                                                                      
    class JoyGetPos
      def call(args)
        status = ZRGSS_Win32Compat::Joystick.status(args[0])
        return status unless status.zero?
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[1])
        return 165 unless buffer && buffer.bytesize >= 16
        x, y, z, _r, _u, buttons = ZRGSS_Win32Compat::Joystick.sample
        ZRGSS_Win32Compat.write_buffer(buffer, [x, y, z, buttons & 0xF].pack("V4"))
        0
      end
    end

                                                              
    class JoyGetDevCaps
      def call(args)
        wide = self.class == JoyGetDevCapsW
        status = ZRGSS_Win32Compat::Joystick.status(args[0])
        return status unless status.zero?
        caps = ZRGSS_Win32Compat::Joystick.caps(wide)
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[1])
        return 165 unless buffer && args[2].to_i >= caps.bytesize && buffer.bytesize >= caps.bytesize
        ZRGSS_Win32Compat.write_buffer(buffer, caps)
        0
      end
    end
    JoyGetDevCapsA = JoyGetDevCaps
    class JoyGetDevCapsW < JoyGetDevCaps; end

                                                                             
                                                                         
                                                                     
    class MciSendString
      VIDEO_TYPE = /\btype\s+(?:avivideo|mpegvideo|digitalvideo)\b/i
      VIDEO_FILE = /\.(?:avi|mpe?g|m1v|wmv|asf|mp4|mov)\z/i
      AUDIO_FILE = /\.(?:mp3|mp2|wma|wav|mid|midi|rmi|ogg|m4a|aac|flac)\z/i
      OPEN = /\A\s*open\s+(?:"([^"]*)"|(\S+))/i
      @audio_logged = false

      class << self
        attr_accessor :audio_logged
      end

      def call(args)
        command = command_text(args[0])
        return 0 unless (match = OPEN.match(command))
        path = match[1] || match[2]
        if AUDIO_FILE =~ path
          unless MciSendString.audio_logged
            MciSendString.audio_logged = true
            System.puts("[ZRGSS Win32] mciSendString: MCI audio is not played: #{path}")
          end
          return 0
        end
        return 0 unless VIDEO_TYPE =~ command || VIDEO_FILE =~ path
        __zrgss_report_unsupported_movie__(path) if respond_to?(:__zrgss_report_unsupported_movie__, true)
        274
      end

      private

      def command_text(value)
        return "" unless value.is_a?(String)
        bytes = ZRGSS_Win32Compat.binary(value)
        ZRGSS_Win32Compat.text(bytes[0, bytes.index("\0") || bytes.size])
      end
    end
    MciSendStringA = MciSendString

    class MciSendStringW < MciSendString
      private

      def command_text(value)
        value.is_a?(String) ? ZRGSS_Win32Compat.wide_string(value).to_s : ""
      end
    end
  end

  module Shell32
                                                                          
                                                                            
                                                       
    class ShellExecute
      URL = %r{\A(?:https?://|mailto:)\S+\z}i

      def call(args)
        open(ZRGSS_Win32Compat.c_string(args[1]), ZRGSS_Win32Compat.c_string(args[2]))
      end

      def open(verb, target)
        verb = ZRGSS_Win32Compat.ansi_text(verb).downcase unless verb.nil?
        return 31 unless verb.nil? || verb.empty? || verb == "open"
        url = ZRGSS_Win32Compat.ansi_text(target).strip
        return 2 if url.empty?                       
        return 31 unless URL =~ url && defined?(ZRGSS_Win32Compat::NATIVE_LAUNCH)
        ZRGSS_Win32Compat::NATIVE_LAUNCH.call(url)
        42
      rescue Exception => error                                    
        raise unless error.is_a?(StandardError) || error.class.name == "MKXPError"
        5                                                             
      end
    end
    ShellExecuteA = ShellExecute

    class ShellExecuteW < ShellExecute
      def call(args)
        open(ZRGSS_Win32Compat.wide_string(args[1]), ZRGSS_Win32Compat.wide_string(args[2]))
      end
    end

                                                                           
                                                                          
    class ShellExecuteEx < ShellExecute
      def call(args)
        info = ZRGSS_Win32Compat.mutable_buffer(args[0])
        return 0 unless info && info.bytesize >= 4
        bytes = ZRGSS_Win32Compat.binary(info)
        size = ZRGSS_Win32Compat.read_le32(bytes)
        layout = { 60 => [4, 12, 16, 32], 112 => [8, 16, 24, 56] }[size]
        return 0 unless layout && bytes.size >= size
        width, verb_at, file_at, result_at = layout
        read = lambda do |offset|
          width == 4 ? ZRGSS_Win32Compat.read_le32(bytes, offset) : ZRGSS_Win32Compat.read_le64(bytes, offset)
        end
        verb = text(read.call(verb_at))
        file = text(read.call(file_at))
        result = open(verb, file)
        ZRGSS_Win32Compat.write_buffer(info, width == 4 ? ZRGSS_Win32Compat.le32(result) : ZRGSS_Win32Compat.le64(result), result_at)
        result > 32 ? 1 : 0
      end

      private

      def text(pointer)
        ZRGSS_Win32Compat.c_string(pointer) if ZRGSS_Win32Compat.owned_region(pointer)
      end
    end
    ShellExecuteExA = ShellExecuteEx

    class ShellExecuteExW < ShellExecuteEx
      private

      def text(pointer)
        ZRGSS_Win32Compat.wide_string(pointer) if ZRGSS_Win32Compat.owned_region(pointer)
      end
    end

    class SHGetFolderPath
      def call(args)
        folder = ZRGSS_Win32Compat.special_folder(args[1])
        return -0x7ff8ffa9 unless folder                                        
        return -0x7fffbffb if ZRGSS_Win32Compat.copy_to_buffer(args[4], folder, 260).zero?         
        0
      end
    end
    SHGetFolderPathA = SHGetFolderPath

    class SHGetFolderPathW
      def call(args)
        folder = ZRGSS_Win32Compat.special_folder(args[1])
        return -0x7ff8ffa9 unless folder
        return -0x7fffbffb if ZRGSS_Win32Compat.copy_to_wide_buffer(args[4], folder, 260).zero?
        0
      end
    end

    class SHGetSpecialFolderPath
      def call(args)
        folder = ZRGSS_Win32Compat.special_folder(args[2])
        folder && ZRGSS_Win32Compat.copy_to_buffer(args[1], folder, 260) > 0 ? 1 : 0
      end
    end
    SHGetSpecialFolderPathA = SHGetSpecialFolderPath

    class SHGetSpecialFolderPathW
      def call(args)
        folder = ZRGSS_Win32Compat.special_folder(args[2])
        folder && ZRGSS_Win32Compat.copy_to_wide_buffer(args[1], folder, 260) > 0 ? 1 : 0
      end
    end
  end

  module User32
                                                                       
                                                                             
                                     
    class GetKeyboardState
      TOGGLES = [0x14, 0x90, 0x91].freeze

      def call(args)
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[0])
        return 0 unless buffer
        states = Array.new(256, 0)
        Scancodes::WIN32INV.each_key { |vkey| states[vkey] = 0x80 if vkey.between?(1, 255) && common_keystate(vkey) == 1 }
        TOGGLES.each { |vkey| states[vkey] |= 1 if ZRGSS_Win32Compat::KeyState.toggled?(vkey) }
        ZRGSS_Win32Compat.write_buffer(buffer, states.pack("C*")[0, [buffer.bytesize, 256].min])
        1
      end
    end

                                                                              
                                                   
    class GetCursorPos
      def call(args)
        ZRGSS_Win32Compat::WIN32_STATE.call(4, 0) if defined?(ZRGSS_Win32Compat::WIN32_STATE)
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[0])
        return 0 unless buffer && buffer.bytesize >= 8
        ZRGSS_Win32Compat.write_buffer(buffer, [Input.mouse_x, Input.mouse_y].pack("V2"))
        1
      end
    end

    class GetKeyboardLayout
      def call(_args)
        ZRGSS_Win32Compat::KeyboardLayout::HKL
      end
    end

    class GetKeyboardLayoutList
      def call(args)
        return 1 if args[0].to_i.zero?
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[1])
        return 0 unless buffer && buffer.bytesize >= 4
        ZRGSS_Win32Compat.write_buffer(buffer, ZRGSS_Win32Compat.le32(ZRGSS_Win32Compat::KeyboardLayout::HKL))
        1
      end
    end

    class GetKeyboardLayoutName
      def call(args)
        ZRGSS_Win32Compat.copy_to_buffer(args[0], "00000409", 9) > 0 ? 1 : 0
      end
    end
    GetKeyboardLayoutNameA = GetKeyboardLayoutName

    class GetKeyboardLayoutNameW
      def call(args)
        ZRGSS_Win32Compat.copy_to_wide_buffer(args[0], "00000409", 9) > 0 ? 1 : 0
      end
    end

    class MapVirtualKey
      def call(args)
        ZRGSS_Win32Compat::KeyboardLayout.map_virtual_key(args[0], args[1])
      end
    end
    %w[MapVirtualKeyA MapVirtualKeyW MapVirtualKeyEx MapVirtualKeyExA MapVirtualKeyExW].each { |name| const_set(name, MapVirtualKey) }

                                                                          
                                                                            
                                                                  
    class ToUnicode
      def call(args)
        return 0 if args[1].to_i & 0x8000 != 0
        char = ZRGSS_Win32Compat::KeyboardLayout.character(args[0], ZRGSS_Win32Compat::KeyboardLayout.state_buffer(args[2]))
        return 0 unless char && args[4].to_i > 0
        ZRGSS_Win32Compat.copy_to_wide_buffer(args[3], char, args[4].to_i + 1)
      end
    end
    ToUnicodeEx = ToUnicode

                                                                   
    class ToAscii
      def call(args)
        return 0 if args[1].to_i & 0x8000 != 0
        char = ZRGSS_Win32Compat::KeyboardLayout.character(args[0], ZRGSS_Win32Compat::KeyboardLayout.state_buffer(args[2]))
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[3])
        return 0 unless char && buffer && buffer.bytesize >= 2
        ZRGSS_Win32Compat.write_buffer(buffer, [ZRGSS_Win32Compat.byte_at(char, 0)].pack("v"))
        1
      end
    end
    ToAsciiEx = ToAscii

    class GetKeyState
      def call(args)
        ZRGSS_Win32Compat::KeyState.key_state(args[0])
      end
    end

    class GetAsyncKeyState
      def call(args)
        ZRGSS_Win32Compat::KeyState.async_key_state(args[0])
      end
    end

                                                                              
                                                                
                                                                     
                                                                           
                                                                          
                                                                             
                                                                             
                                                               
    class MessageBox
      STYLES = [%w[ok], %w[ok cancel], %w[abort retry ignore], %w[yes no cancel], %w[yes no], %w[retry cancel],
                %w[cancel tryAgain continue]].freeze
      IDS = { "ok" => 1, "cancel" => 2, "abort" => 3, "retry" => 4, "ignore" => 5, "yes" => 6, "no" => 7, "tryAgain" => 10, "continue" => 11 }.freeze

      def call(args)
        show(text(args[1]), text(args[2]), args[3])
      end

      private

      def text(value)
        ZRGSS_Win32Compat.ansi_text(ZRGSS_Win32Compat.c_string(value))
      end

      def show(body, caption, style)
        style = style.to_i
        buttons = STYLES[style & 0xF] || STYLES[0]
        default = [(style >> 8) & 0xF, buttons.size - 1].min
        resolution = if respond_to?(:__zrgss_message_box__, true)
          __zrgss_message_box__(ZRGSS_Win32Compat.utf8_copy(caption.to_s), ZRGSS_Win32Compat.utf8_copy(body.to_s.gsub("\r\n", "\n")), buttons.join("\n"))
        else
          System.puts("[ZRGSS Win32] MessageBox: #{caption}: #{body}")
          0
        end
        index = case resolution
        when 3 then 0
        when 1 then [1, buttons.size - 1].min
        when 2 then buttons.size == 3 ? 2 : buttons.index("cancel") || buttons.size - 1
        else default
        end
        IDS.fetch(buttons[index])
      end
    end
    MessageBoxA = MessageBox

    class MessageBoxW < MessageBox
      private

      def text(value)
        ZRGSS_Win32Compat.wide_string(value).to_s
      end
    end
                                                                             
                                                  
    MessageBoxEx = MessageBoxExA = MessageBoxTimeout = MessageBoxTimeoutA = MessageBox
    MessageBoxExW = MessageBoxTimeoutW = MessageBoxW

                                                                        
                                                                         
                                                                
    class FindWindow
      def call(args)
        find(ZRGSS_Win32Compat.c_string(args[0]), ZRGSS_Win32Compat.c_string(args[1]))
      end

      private

      def find(class_name, title)
        return class_name.casecmp("RGSS Player") == 0 ? 42 : 0 unless class_name.nil?
        return 42 if title.nil?
        window = System.respond_to?(:window_title) ? System.window_title.to_s : ""
        !window.empty? && ZRGSS_Win32Compat.ansi_text(title).casecmp(window) == 0 ? 42 : 0
      rescue StandardError
        0
      end
    end
    remove_const(:FindWindowA) if ZRGSS_Win32Compat.own_const?(self, :FindWindowA)
    FindWindowA = FindWindow

                                                                       
    class FindWindowEx < FindWindow
      def call(args)
        return 0 unless [0, nil].include?(args[0]) && [0, nil].include?(args[1])
        find(ZRGSS_Win32Compat.c_string(args[2]), ZRGSS_Win32Compat.c_string(args[3]))
      end
    end
    FindWindowExA = FindWindowEx

    class FindWindowW < FindWindow
      def call(args)
        find(ZRGSS_Win32Compat.wide_string(args[0]), ZRGSS_Win32Compat.wide_string(args[1]))
      end
    end

    class FindWindowExW < FindWindow
      def call(args)
        return 0 unless [0, nil].include?(args[0]) && [0, nil].include?(args[1])
        find(ZRGSS_Win32Compat.wide_string(args[2]), ZRGSS_Win32Compat.wide_string(args[3]))
      end
    end

                                                                            
                                                                          
    class GetForegroundWindow
      def call(_args)
        42
      end
    end
    GetActiveWindow = GetForegroundWindow
    GetFocus = GetForegroundWindow

    class GetWindowRect
      def call(args)
        return 0 unless args[0].to_i == 42

        buffer = ZRGSS_Win32Compat.mutable_buffer(args[1])
        return 0 unless buffer
        rectangle = [0, 0, Graphics.width, Graphics.height].pack("V4")
        ZRGSS_Win32Compat.write_buffer(buffer, rectangle)
        1
      end
    end

                                                                            
                                                                         
                                                                          
                      
    class GetClientRect
      def call(args)
        return 0 unless args[0].to_i == 42

        buffer, offset = ZRGSS_Win32Compat.output_region(args[1])
        return 0 unless buffer
        rectangle = [0, 0, Graphics.width, Graphics.height].pack("V4")
        ZRGSS_Win32Compat.write_buffer(buffer, rectangle, offset)
        1
      end
    end

                                                                       
                                                                              
                                                                               
    if defined?(CFG) && [nil, true].include?(CFG.to_hash["legacyDesktopWorkArea"]) &&
        !ZRGSS_Win32Compat.own_const?(self, :SystemParametersInfo)
      class SystemParametersInfo
        def call(args)
          return 0 unless args[0] == 0x30                  

          width = Graphics.display_pixel_width
          height = Graphics.display_pixel_height
          return 0 unless width.is_a?(Integer) && height.is_a?(Integer) &&
            width.between?(1, 0x7fffffff) && height.between?(1, 0x7fffffff)

          rectangle = [0, 0, width, height].pack("V4")
          buffer = ZRGSS_Win32Compat.mutable_buffer(args[2])
          return 0 unless buffer
          ZRGSS_Win32Compat.write_buffer(buffer, rectangle)
          1
        end
      end
    end

    class GetSystemMetrics
      def call(args)
        case args[0]
        when 0 then Graphics.display_pixel_width
        when 1 then Graphics.display_pixel_height
        else 0
        end
      end
    end
  end
end

                                                                        
module Graphics
  class << self
    alias_method :zrgss_keystate_update, :update
    def update
      zrgss_keystate_update
      ZRGSS_Win32Compat::KeyState.update
    end
  end
end

                                                                           
                                                                             
                                                                             
if [1, 2].include?($rgss_version) && CFG.to_hash['legacyKernelIniAPI'] == true
  ZRGSS_Win32Compat.install_kernel_ini_api
end

                                                                       
                                                                             
                                                                             
if [1, 2].include?($rgss_version) && CFG.to_hash['legacyWinInetHTTP'] == true
  module ZRGSS_Win32Compat::WinInetHTTP
    MAX_HANDLES = 128
    MAX_RESPONSE_BYTES = 32 * 1024 * 1024
    MAX_RETAINED_BYTES = 64 * 1024 * 1024
    NO_AUTO_REDIRECT = 0x00200000
    FUNCTIONS = {
      'internetopen' => :open, 'internetopena' => :open,
      'internetconnect' => :connect, 'internetconnecta' => :connect,
      'internetopenurl' => :open_url, 'internetopenurla' => :open_url,
      'internetreadfile' => :read, 'httpqueryinfo' => :query,
      'httpqueryinfoa' => :query, 'internetclosehandle' => :close
    }.freeze
    @lock = ZRGSS_Win32Compat.new_lock
    @handles = {}
    @next_handle = 0x10000000
    @retained_bytes = 0

    class Call
      def initialize(operation)
        @operation = operation
      end

      def call(args)
        ZRGSS_Win32Compat::WinInetHTTP.send(@operation, args)
      rescue StandardError => error
                                                                               
                                                                            
        System.puts("[ZRGSS WinInet] #{@operation}: #{error.class}: #{error.message}")
        0
      end
    end

    class << self
      def implementation(function)
        operation = FUNCTIONS[function]
        operation && Call.new(operation)
      end

      def c_string(value)
        return '' if value.nil? || value == 0
        return nil unless value.is_a?(String)

        bytes = ZRGSS_Win32Compat.binary(value)
        bytes[0, bytes.index("\0") || bytes.size]
      end

      def buffer(value, size)
        value = ZRGSS_Win32Compat.mutable_buffer(value)
        value if value.is_a?(String) && value.bytesize >= size
      end

      def uint32(value)
        value.is_a?(Integer) && value.between?(0, 0xffffffff)
      end

      def write_dword(target, value)
        ZRGSS_Win32Compat.write_buffer(target, ZRGSS_Win32Compat.le32(value))
      end

                                                                                
      def admit(entry)
        return 0 if @handles.size >= MAX_HANDLES || @next_handle > 0x7fffffff

        handle = @next_handle
        @next_handle += 1
        @handles[handle] = entry
        handle
      end

      def open(args)
        return 0 unless args.size == 5
        agent, access, proxy, bypass, flags = args
        agent, proxy, bypass = c_string(agent), c_string(proxy), c_string(bypass)
                                                                             
                                                                          
                                                                               
        return 0 unless agent && proxy && bypass && [0, 1].include?(access) &&
          proxy.empty? && bypass.empty? && flags == 0 &&
          !(/[\x00-\x1f\x7f]/ =~ agent)

        @lock.synchronize { admit(:kind => :session, :agent => agent) }
      end

      def connect(args)
        return 0 unless args.size == 8
        parent, server, port, user, password, service, flags, context = args
        server, user, password = c_string(server), c_string(user), c_string(password)
                                                                          
                                                                         
        return 0 unless server && /\A[A-Za-z0-9][A-Za-z0-9.-]*\z/ =~ server &&
          uint32(port) && port <= 65535 && user == '' && password == '' &&
          service == 3 && [0, 1].include?(flags) && context == 0

        @lock.synchronize do
          root = @handles[parent]
          root && root[:kind] == :session ? admit(:kind => :connection, :parent => parent,
            :server => server, :port => port.zero? ? 80 : port) : 0
        end
      end

      def request_headers(value, length, agent)
        headers = agent.empty? ? {} : { 'User-Agent' => agent }
        return headers if length == 0
        return nil unless value.is_a?(String)

        bytes = if length == -1 || length == 0xffffffff
          c_string(value)
        elsif uint32(length) && length <= value.bytesize
          ZRGSS_Win32Compat.binary(value)[0, length]
        end
        return nil unless bytes && !bytes.include?("\0")
        names = {}
        bytes.split("\r\n").each do |line|
          match = /\A([!\#$%&'*+.^_`|~0-9A-Za-z-]+):[ \t]*([^\r\n]*)\z/n.match(line)
          return nil unless match
          name, content = match.captures
          normalized = name.downcase
          return nil if names[normalized] || /[\x00-\x08\x0a-\x1f\x7f]/n =~ content
          names[normalized] = true
          headers.delete_if { |key, _| key.casecmp(name) == 0 }
          headers[name] = content
        end
        headers
      end

      def open_url(args)
        return 0 unless args.size == 6
        parent, url, header_text, header_length, flags, context = args
        url = c_string(url)
        return 0 unless url && uint32(flags) && (flags & ~NO_AUTO_REDIRECT).zero? && context == 0
        match = /\A(https?):\/\/(\[[0-9A-Fa-f:.]+\]|[A-Za-z0-9][A-Za-z0-9.-]*)(?::([0-9]+))?([\/?][^\x00-\x20\x7f#]*)?\z/n.match(url)
        return 0 unless match && (!match[3] || match[3].to_i.between?(1, 65535))
        root = @lock.synchronize { @handles[parent] if @handles.size < MAX_HANDLES }
        return 0 unless root && root[:kind] == :session
        headers = request_headers(header_text, header_length, root[:agent])
        return 0 unless headers

                                                                            
                                                                           
                                                                           
        response = HTTPLite.get(url, headers, (flags & NO_AUTO_REDIRECT).zero?)
        return 0 unless response.is_a?(Hash) && response[:body].is_a?(String) &&
          response[:headers].is_a?(Hash) && response[:status].is_a?(Integer) &&
          response[:status].between?(100, 599)
        body = ZRGSS_Win32Compat.binary(response[:body])
        return 0 if body.size > MAX_RESPONSE_BYTES
        @lock.synchronize do
                                                                              
                                                                              
          return 0 unless @handles[parent].equal?(root) &&
            @retained_bytes + body.size <= MAX_RETAINED_BYTES
          handle = admit(:kind => :request, :parent => parent, :body => body, :cursor => 0,
            :headers => response[:headers], :status => response[:status])
          @retained_bytes += body.size unless handle.zero?
          handle
        end
      end

      def read(args)
        return 0 unless args.size == 4
        handle, target, size, count = args
        count = buffer(count, 4)
        return 0 unless count
        write_dword(count, 0)                                                    
        return 0 unless uint32(size)
        target = buffer(target, size)
        return 0 unless (target || size.zero?) && !target.equal?(count)
        @lock.synchronize do
          entry = @handles[handle]
          return 0 unless entry && entry[:kind] == :request
          bytes = entry[:body][entry[:cursor], size] || ''
          ZRGSS_Win32Compat.write_buffer(target, bytes) unless bytes.empty?
          write_dword(count, bytes.size)
          entry[:cursor] += bytes.size
          1
        end
      end

      def query(args)
        return 0 unless args.size == 5
        handle, level, target, length, index = args
        length = buffer(length, 4)
        return 0 unless length && [5, 19].include?(level)
        capacity = ZRGSS_Win32Compat.read_le32(length)
        index = nil if index.nil? || index == 0
        index = buffer(index, 4) if index
        return 0 if (!args[4].nil? && args[4] != 0 && !index) ||
          (index && (ZRGSS_Win32Compat.read_le32(index) != 0 || index.equal?(length)))
        target = buffer(target, capacity)
        return 0 if target && (target.equal?(length) || target.equal?(index))
        @lock.synchronize do
          entry = @handles[handle]
          return 0 unless entry && entry[:kind] == :request
          value = if level == 19
            entry[:status].to_s
          else
            pair = entry[:headers].find { |name, _| name.is_a?(String) && name.casecmp('Content-Length') == 0 }
            pair && pair[1]
          end
          return 0 unless value.is_a?(String)
          value = ZRGSS_Win32Compat.binary(value)
          return 0 if value.include?("\0") || value.size >= 0xffffffff
          required = value.size + 1
          if capacity < required || !target
            write_dword(length, required)
            return 0
          end
          ZRGSS_Win32Compat.write_buffer(target, value + "\0")
          write_dword(length, value.size)
          write_dword(index, 1) if index
          1
        end
      end

      def close(args)
        return 0 unless args.size == 1
        @lock.synchronize do
          handle = args[0]
          return 0 unless @handles.key?(handle)
          children = @handles.keys.select { |key| @handles[key][:parent] == handle }
                                                                                
          ([handle] + children).each do |key|
            entry = @handles.delete(key)
            @retained_bytes -= entry[:body].size if entry[:kind] == :request
          end
          1
        end
      end
    end
  end
end

                                                                       
                                                                           
                                                     
def kappatalize(string)
  return string if string.empty?
  bytes = string.dup
  bytes.force_encoding(Encoding::ASCII_8BIT) if defined?(::Encoding)
  result = bytes[0, 1].upcase + (bytes[1, bytes.size - 1] || "")
  result.force_encoding(string.encoding) if defined?(::Encoding)
  result
end

                                                                        
                                                                             
                                                                             
                                                                           
unless Object.const_defined?(:FmodEx)
  module FmodEx
    @sounds = {}
    @native_audio = {}
    [:bgm_play, :bgm_fade, :bgm_stop, :bgs_play, :bgs_fade, :bgs_stop,
     :me_play, :me_fade, :me_stop, :se_play, :se_stop].each do |name|
      @native_audio[name] = Audio.method(name)
    end

    class << self
      def init(_channels = 32)
        true
      end

      def bgm_play(name, volume = 100, pitch = 100)
        @native_audio[:bgm_play].call(name, volume, pitch)
        @sounds[:bgm] = ZRGSS_Win32Compat::FmodSound.new(:bgm)
      end

      def bgs_play(name, volume = 100, pitch = 100)
        @native_audio[:bgs_play].call(name, volume, pitch)
        @sounds[:bgs] = ZRGSS_Win32Compat::FmodSound.new(:bgs)
      end

      def me_play(name, volume = 100, pitch = 100)
        @native_audio[:me_play].call(name, volume, pitch)
        @sounds[:me] = ZRGSS_Win32Compat::FmodSound.new(:me)
      end

      def se_play(name, volume = 100, pitch = 100)
        @native_audio[:se_play].call(name, volume, pitch)
        ZRGSS_Win32Compat::FmodSound.new(:se)
      end

                                                                        
                                                                       
      [:bgm, :bgs, :me].each do |kind|
        define_method("#{kind}_fade") do |time,|
          @native_audio["#{kind}_fade".to_sym].call(time)
        end
        define_method("#{kind}_stop") do ||
          @native_audio["#{kind}_stop".to_sym].call
          @sounds.delete(kind)
          nil
        end
        define_method("#{kind}_sound") { || @sounds[kind] }
      end

      def se_stop
        @native_audio[:se_stop].call
      end
    end
  end
end

require File.join(File.dirname(__FILE__), '..', 'kgl2_autoload.rb')
ZRGSS_Win32Compat::KGL2Autoload.configure(
  File.dirname(File.dirname(File.expand_path(__FILE__))),
  CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false)

class Win32API
  alias_method :zrgss_upstream_wrap_initialize, :initialize

  def initialize(dll, func, *args)
    library = dll.to_s.sub(/\.dll\z/i, "").downcase
    function = func.to_s.downcase
    implementation = if (!System.is_windows? || !NATIVE_ON_WINDOWS) &&
        ZRGSS_Win32Compat::KGL2Autoload.library?(dll)
      ZRGSS_Win32Compat::KGL2Autoload.implementation(dll, func)
    elsif ["input", "aworks"].include?(library) && defined?(ZRGSSInputDLL)
      case function
      when "inputinitialize" then ZRGSSInputDLL::InputInitialize.new
      when "inputupdate" then ZRGSSInputDLL::InputUpdate.new
      end
    elsif library.split(/[\\\/]/).last =~ /\Argss[123]\d{2}[a-z]?\z/ &&
        (!System.is_windows? || !NATIVE_ON_WINDOWS) &&
        !ZRGSS_Win32Compat.shim_class(dll, func)
      case function
      when 'rgssgetrtppath' then ZRGSS_Win32Compat::RGSSGetRTPPath.new(args[1])
      when 'rgssgetpathwithrtp' then ZRGSS_Win32Compat::RGSSGetPathWithRTP.new
      end
    elsif library == "rgss linker" && function == "rgsslinker_initialize"
      ZRGSS_Win32Compat::RGSSLinkerInitialize.new
    elsif library == "rgss fmodex" && function == "init_fmodex"
      ZRGSS_Win32Compat::InitFmodEx.new
    elsif library == "wininet" && (!System.is_windows? || !NATIVE_ON_WINDOWS) &&
        ZRGSS_Win32Compat.own_const?(ZRGSS_Win32Compat, :WinInetHTTP)
                                                                           
      dll_impl = ZRGSS_Win32Compat.own_const(Win32API_Impl, 'Wininet') if ZRGSS_Win32Compat.own_const?(Win32API_Impl, 'Wininet')
      unless dll_impl && dll_impl.const_defined?(kappatalize(func.to_s.dup))
        ZRGSS_Win32Compat::WinInetHTTP.implementation(function)
      end
    end
                                                                      
                                                                       
    if !implementation && (!System.is_windows? || !NATIVE_ON_WINDOWS)
      shim = ZRGSS_Win32Compat.shim_class(dll, func)
      implementation = shim.new if shim
    end
    if implementation
      @dll = dll
      @func = func
      @called = false
      @mkxp_wrap_impl = implementation
      @mkxp_native_available = false
      return
    end

    zrgss_upstream_wrap_initialize(dll, func, *args)
  rescue NameError => error
    raise if ZRGSS_Win32Compat::KGL2Autoload.load_failure?(error)
    non_native_host = !System.is_windows? || !NATIVE_ON_WINDOWS
    raise unless non_native_host && error.message.start_with?("wrong constant name")

    @dll = dll
    @func = func
    @called = false
    @mkxp_wrap_impl = nil
    @mkxp_native_available = false
    nil
  end

  alias_method :zrgss_upstream_wrap_call, :call
  def call(*args)
    if !@mkxp_wrap_impl && !@mkxp_native_available && TOLERATE_ERRORS &&
        (status = ZRGSS_Win32Compat.unsupported_status(@dll, @func))
      System.puts("[Win32API] [#{@dll}:#{@func}] #{args.inspect}") unless @called
      @called = true
      return status
    end
    zrgss_upstream_wrap_call(*args)
  end
                                                        
  alias_method :Call, :call
end

                                                                 
require File.join(File.dirname(__FILE__), '..', 'input_dll_compat.rb')

                                                                    
                                                                        
                                                                           
                                                                       
                                                                          
                                                                          
module Win32API_Impl
  module Gdi32
    module Fonts
      FIRST = 0x7a5f0000
      @faces = {}
      @selected = {}
      @next = FIRST

      class << self
        def create(name)
          name = name.to_s
          handle = @next
          @next += 4
          @faces[handle] = name.empty? || !Font.exist?(name) ? 'Arial' : name
          handle
        end

        def select(dc, object)
          return nil unless @faces.key?(object)
          previous = @selected[dc]
          @selected[dc] = object
          previous || FIRST - 4
        end

        def delete(object)
          return false unless @faces.key?(object)
          @faces.delete(object)
          @selected.delete_if { |_, handle| handle == object }
          true
        end

        def face(dc)
          @faces[@selected[dc]]
        end
      end
    end

                                                                            
    class CreateFont
      def call(args)
        Fonts.create(ZRGSS_Win32Compat.ansi_text(ZRGSS_Win32Compat.c_string(args[13]).to_s))
      end
    end

    class CreateFontW
      def call(args)
        Fonts.create(ZRGSS_Win32Compat.wide_string(args[13]).to_s)
      end
    end

    class SelectObject
      def call(args)
        Fonts.select(args[0], args[1]) || 0
      end
    end

    class DeleteObject
      def call(args)
        Fonts.delete(args[0]) ? 1 : 0
      end
    end

                                                                         
    class GetTextFace
      def call(args)
        face = Fonts.face(args[0])
        return 0 unless face
        ZRGSS_Win32Compat.copy_to_buffer(args[2], face, args[1]) + 1
      end
    end

    class GetTextFaceW
      def call(args)
        face = Fonts.face(args[0])
        return 0 unless face
        ZRGSS_Win32Compat.copy_to_wide_buffer(args[2], face, args[1]) + 1
      end
    end
  end
end
