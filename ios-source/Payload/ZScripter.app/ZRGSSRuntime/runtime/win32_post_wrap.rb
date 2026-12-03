                                                                             
                                                                   
                                                                          
                                                                           
              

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
  RAW_GETBYTE = String.instance_method(:getbyte)
  RAW_SETBYTE = String.instance_method(:setbyte)
                                                                              
                                                                           
                                           
  if defined?(MiniFFI) && MiniFFI.respond_to?(:__zrgss_write_string__, true)
    STRING_WRITER = MiniFFI.method(:__zrgss_write_string__)
  end
  UTF8_BOM = "\xEF\xBB\xBF".b.freeze
  UTF16_BOMS = { "\xFF\xFE".b => Encoding::UTF_16LE, "\xFE\xFF".b => Encoding::UTF_16BE }.freeze
                                                                                      
  DATA_FOLDERS = [0x05, 0x1a, 0x1c, 0x23, 0x28, 0x2e].freeze
                                                   
  MAX_PATH = 260
  @pinned = ObjectSpace::WeakMap.new
  @unowned_logged = {}

  class << self
    def byte_at(string, index)
      string.is_a?(String) ? RAW_GETBYTE.bind_call(string, index) : string.getbyte(index)
    end

    def store_byte(target, index, byte)
      target.is_a?(String) ? RAW_SETBYTE.bind_call(target, index, byte) : target.setbyte(index, byte)
    end

    def write_buffer(buffer, bytes, offset = 0)
                                                                             
                                                                             
                                   
      if buffer.is_a?(String)
        if offset.negative? || offset + bytes.bytesize > buffer.bytesize
          raise IndexError, "Win32 output exceeds owned String buffer"
        end
        return STRING_WRITER.call(buffer, bytes, offset) if defined?(STRING_WRITER)
      end
      bytes.bytes.each_with_index { |byte, index| store_byte(buffer, offset + index, byte) }
    end

                                                                             
                                                                            
                                                                            
                                                                        
                                                                             
                                                                          
    def pin_pointers(items)
      items.each do |item|
        next unless item.is_a?(String)
        address = RAW_PACK.bind_call([item], "p").unpack1("J")
        next if address.zero?
                                                                         
        [address, address & 0xffffffff].each { |key| @pinned[key] = item unless @pinned[key].equal?(item) }
      end
    end

                                                                           
                                                                           
    def owned_region(value)
      return [value, 0] if value.is_a?(String)
      return nil unless value.is_a?(Integer) && !value.zero?
      key = value.negative? && value >= -0x80000000 ? value + 0x100000000 : value
      exact = @pinned[key]
      return [exact, 0] if exact
      wide = key > 0xffffffff
      @pinned.each do |base, item|
        next unless (base > 0xffffffff) == wide && key > base && key < base + item.bytesize
        return [item, key - base]
      end
      nil
    end

    def mutable_buffer(value)
      return value if value.respond_to?(:setbyte)
      region = owned_region(value)
      region[0] if region && region[1].zero?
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
      bytes = value.to_s.b.byteslice(0, [capacity - reserve, 0].max) || "".b
      terminators = [reserve, capacity - bytes.bytesize].min
      write_buffer(buffer, bytes + ("\0".b * terminators))
      bytes.bytesize
    end

                                                                            
                                                                          
                                                                            
    def c_string(value)
      return nil if value.nil? || value == 0
      if value.is_a?(Integer)
        region = owned_region(value)
        return value.to_s.b unless region
        bytes = region[0].b.byteslice(region[1], region[0].bytesize - region[1]) || "".b
      else
        bytes = value.to_s.b
      end
      bytes.byteslice(0, bytes.index("\0") || bytes.bytesize)
    end

    def c_strings(args, *indexes)
      indexes.map { |index| c_string(args[index]) }
    end

                                                                      
                                                                            
                                     
    def ansi_text(value)
      bytes = value.to_s.b
      utf8 = bytes.dup.force_encoding(Encoding::UTF_8)
      return utf8 if utf8.valid_encoding?
      sjis = bytes.dup.force_encoding(Encoding::Windows_31J)
      sjis.valid_encoding? ? sjis.encode(Encoding::UTF_8) : utf8.scrub
    rescue EncodingError
      utf8.scrub
    end

                                                                            
                                                                            
                                                                           
                                                                            
                                                               
    def host_path(path)
      raw = c_string(path).to_s
      translated = raw.tr("\\", "/")
      return translated if raw == translated || File.exist?(translated) || File.directory?(File.dirname(translated))
      folder = raw.byteslice(0, raw.rindex("\\"))
      File.exist?(raw) || (!folder.empty? && File.directory?(folder)) ? raw : translated
    rescue ArgumentError
      translated
    end

                                                                               
                                                                                 
    def text(value)
      string = value.to_s
      string = string.dup.force_encoding(Encoding::UTF_8) if string.encoding == Encoding::ASCII_8BIT
      string.valid_encoding? ? string : string.scrub
    end

    def wide_string(value)
      return nil if value.nil?
      value = mutable_buffer(value)
      return nil unless value
      bytes = value.to_s.b
      terminator = nil
      0.step(bytes.bytesize - 2, 2) do |index|
        if byte_at(bytes, index) == 0 && byte_at(bytes, index + 1) == 0
          terminator = index
          break
        end
      end
      bytes = bytes.byteslice(0, terminator || bytes.bytesize)
      bytes.force_encoding("UTF-16LE").encode("UTF-8", invalid: :replace, undef: :replace)
    end

    def copy_to_wide_buffer(buffer, value, capacity, double_nul = false)
      capacity = capacity.to_i
      return 0 if capacity <= 0
      buffer = mutable_buffer(buffer)
      return 0 unless buffer

      reserve = double_nul ? 2 : 1
      encoded = text(value).encode("UTF-16LE").b
      byte_limit = [capacity - reserve, 0].max * 2
      encoded = encoded.byteslice(0, byte_limit) || "".b
      encoded = encoded.byteslice(0, encoded.bytesize & ~1)
      terminators = [reserve, capacity - encoded.bytesize / 2].min
      write_buffer(buffer, encoded + ("\0".b * terminators * 2))
      encoded.bytesize / 2
    end

                                                                          
                                                                            
                                                                     
    def copy_environment(buffer, value, capacity, wide)
      unit = wide ? 2 : 1
      encoded = wide ? text(value).encode("UTF-16LE").b : value.to_s.b
      length = encoded.bytesize / unit
      return length + 1 if capacity.to_i <= length
      buffer = mutable_buffer(buffer)
      return 0 unless buffer
      write_buffer(buffer, encoded + ("\0".b * unit))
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
      encoded = module_file_names.map { |path| wide ? text(path).encode("UTF-16LE").b : path.b }
      fitting = encoded.find { |path| path.bytesize / unit < capacity }
      if fitting
        write_buffer(buffer, fitting + ("\0".b * unit))
        fitting.bytesize / unit
      else
        write_buffer(buffer, encoded[0].byteslice(0, (capacity - 1) * unit) + ("\0".b * unit))
        capacity
      end
    end

                                                                             
                                                                             
                                                                             
                                                                              
                                                                         
                                                                          
                                                             

                                                                  
    def ini_lines(target)
      bytes = File.binread(target)
      encoding = UTF16_BOMS[bytes.byteslice(0, 2)]
      if encoding
        body = bytes.byteslice(2, bytes.bytesize - 2)
        bytes = body.force_encoding(encoding).encode(Encoding::UTF_8, invalid: :replace, undef: :replace).b
      end
      [bytes.each_line.to_a, encoding]
    end

    def ini_store(target, lines, encoding)
      bytes = lines.map(&:b).join
      if encoding
        bom = UTF16_BOMS.key(encoding)
                                                                 
        text = bytes.force_encoding(Encoding::UTF_8)
        text = text.each_line.map { |line| ansi_text(line) }.join unless text.valid_encoding?
        bytes = bom + text.encode(encoding, invalid: :replace, undef: :replace).b
      end
      File.binwrite(target, bytes)
    end

    def ini_section(line, index)
      text = line.b.strip
      text = text.byteslice(3, text.bytesize).strip if index.zero? && text.start_with?(UTF8_BOM)
      match = text.match(/\A\[([^\]]*)\]/n)
      match && match[1].strip
    end

    def ini_entries(path)
      sections = {}
      section_names = []
      current = nil
      ini_lines(host_path(path))[0].each_with_index do |line, index|
        if (name = ini_section(line, index))
          key = name.downcase
          current = (sections[key] ||= { name: name, values: {}, keys: [] })
          section_names << name unless section_names.any? { |item| item.casecmp?(name) }
          next
        end
        text = line.b.strip
        next if text.empty? || text.start_with?(";", "#")
        if current && (split = text.index("="))
          name = text.byteslice(0, split).strip
          value = text.byteslice(split + 1, text.bytesize).to_s.strip
          if value.bytesize >= 2 && ((value.start_with?("\"") && value.end_with?("\"")) ||
              (value.start_with?("'") && value.end_with?("'")))
            value = value.byteslice(1, value.bytesize - 2)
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
      sections, = ini_entries(path)
      values = sections[section.to_s.b.downcase]
      values && values[:values][key.to_s.b.downcase]
    end

    def ini_read(path, section, key, default)
      sections, section_names = ini_entries(path)
      return [section_names.join("\0") + "\0", true] if section.nil?

      values = sections[section.to_s.b.downcase]
      return [(values ? values[:keys] : []).join("\0") + "\0", true] if key.nil?

      value = values && values[:values][key.to_s.b.downcase]
      [(value.nil? ? default.to_s.b : value), false]
    end

                                                                        
                                                                             
                                                                              
                                                                          
                                                                          
    def profile_int(value, default)
      return default.to_i if value.nil? || value.to_s.empty?
      text = value.to_s.b.sub(/\A[\x00-\x20]+/n, "")
      negative = text.start_with?("-")
      text = text.byteslice(1, text.bytesize) if text.start_with?("-", "+")
      base = 10
      if (prefix = text.match(/\A0([box])/in))
        base = { "b" => 2, "o" => 8, "x" => 16 }[prefix[1].downcase]
        text = text.byteslice(2, text.bytesize)
      end
      result = 0
      text.each_char do |char|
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
      lines, encoding = File.file?(target) ? ini_lines(target) : [[], nil]
      newline = lines.find { |line| line.end_with?("\n") }&.end_with?("\r\n") ? "\r\n".b : "\n".b
      section_name = section.to_s.b
      section_start = nil
      section_end = lines.length
      lines.each_with_index do |line, index|
        name = ini_section(line, index)
        next unless name
        if section_start
          section_end = index
          break
        elsif name.casecmp?(section_name)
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
        key_name = key.to_s.b
        key_index = ((section_start + 1)...section_end).find do |index|
          line = lines[index].b
          split = line.index("=")
          split && !line.strip.start_with?(";", "#") && line.byteslice(0, split).strip.casecmp?(key_name)
        end
        if value.nil?
          if key_index
            lines.delete_at(key_index)
            changed = true
          end
        elsif key_index
          line = lines[key_index]
          ending = line.end_with?("\r\n") ? "\r\n".b : line.end_with?("\n") ? "\n".b : "".b
          lines[key_index] = key_name + "=".b + value.to_s.b + ending
          changed = true
        else
                                                                               
          insert = section_end
          insert -= 1 while insert > section_start + 1 && lines[insert - 1].strip.empty?
          lines[insert - 1] = lines[insert - 1] + newline unless lines[insert - 1].end_with?("\n")
          lines.insert(insert, key_name + "=".b + value.to_s.b + newline)
          changed = true
        end
      elsif !value.nil?
        lines[-1] = lines[-1] + newline unless lines.empty? || lines[-1].end_with?("\n")
        lines << "[".b + section_name + "]".b + newline << key.to_s.b + "=".b + value.to_s.b + newline
        changed = true
      end
      ini_store(target, lines, encoding) if changed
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
      write_buffer(target[0], origin[0].byteslice(origin[1], count), target[1])
      0
    end

                                                                             
                                                                             
                                                    
    def code_page(value)
      page = value.to_i
      return Encoding::UTF_8 if [0, 1, 3, 65001].include?(page)
      encoding = Encoding.find("CP#{page}")
      encoding.dummy? ? nil : encoding
    rescue ArgumentError
      nil
    end

                                                                            
                                                                         
                                  
    def conversion_input(source, length, unit)
      region = owned_region(source)
      return nil unless region
      bytes = region[0].b.byteslice(region[1], region[0].bytesize - region[1]) || "".b
      length = length.to_i
      if length == -1
        terminator = nil
        0.step(bytes.bytesize - unit, unit) do |index|
          next unless bytes.byteslice(index, unit).bytes.all?(&:zero?)
          terminator = index
          break
        end
        (bytes.byteslice(0, terminator || bytes.bytesize) || "".b) + ("\0".b * unit)
      elsif length > 0
        bytes.byteslice(0, [length * unit, bytes.bytesize].min)
      end
    end

    def copy_converted(buffer, encoded, capacity, unit)
      count = encoded.bytesize / unit
      capacity = capacity.to_i
      return count if capacity.zero?
      return 0 if capacity.negative? || capacity < count                            
      buffer = mutable_buffer(buffer)
      return 0 unless buffer
      write_buffer(buffer, encoded)
      count
    end

    def multi_byte_to_wide(code_page_id, flags, source, length, buffer, capacity)
      encoding = code_page(code_page_id)
      bytes = encoding && conversion_input(source, length, 1)
      return 0 unless bytes
      text = bytes.force_encoding(encoding)
                                                                                 
      return 0 if (flags.to_i & 0x8) != 0 && !text.valid_encoding?
      wide = text.encode("UTF-16LE", invalid: :replace, undef: :replace).b
      copy_converted(buffer, wide, capacity, 2)
    rescue EncodingError
      0
    end

    def wide_to_multi_byte(code_page_id, _flags, source, length, buffer, capacity, default_char, used_default)
      encoding = code_page(code_page_id)
      bytes = encoding && conversion_input(source, length, 2)
      return 0 unless bytes
                                                                      
      present = ->(value) { !value.nil? && value != 0 }
      return 0 if code_page_id.to_i == 65001 && (present.call(default_char) || present.call(used_default))
      text = bytes.force_encoding(Encoding::UTF_16LE)
      replacement = present.call(default_char) && (region = owned_region(default_char)) ?
        region[0].b.byteslice(region[1], 1).to_s : ""
      replacement = "?" if replacement.empty? || replacement == "\0"
      replacement = replacement.dup.force_encoding(encoding)
      replacement = "?".encode(encoding) unless replacement.valid_encoding?
      replacement = "\uFFFD" if encoding == Encoding::UTF_8                      
      strict = begin
        text.encode(encoding)
      rescue EncodingError
        nil
      end
      encoded = (strict || text.encode(encoding, invalid: :replace, undef: :replace, replace: replacement)).b
      result = copy_converted(buffer, encoded, capacity, 1)
      if result.positive? && present.call(used_default) && (flag = mutable_buffer(used_default)) && flag.bytesize >= 4
        write_buffer(flag, [strict ? 0 : 1].pack("l<"))
      end
      result
    rescue EncodingError
      0
    end

                                                                              
                                                                            
                                               
    def tick_milliseconds
      Process.clock_gettime(Process::CLOCK_MONOTONIC, :millisecond)
    end

                                                                          
                                                                        
    def write_large_integer(buffer, value)
      buffer, offset = output_region(buffer)
      return 0 unless buffer.is_a?(String) && buffer.bytesize >= offset + 8
      write_buffer(buffer, [value].pack("q<"), offset)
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
      library = dll.to_s.b.sub(/\.dll\z/in, "").downcase
      name = func.to_s.b.sub(/[AW]\z/n, "")
      case library
      when "advapi32"
        case name
        when /\ARegEnum/n then 259                      
        when /\AReg(Create|Set|Delete|Save|Restore|Replace|Load|Unload|Copy|Rename)/n then 5                      
        when "RegCloseKey" then 6                       
        when /\AReg/n then 2                       
        end
      when "shell32"
        if name.match?(/\ASH(GetKnownFolder(Path|IDList|Item)|GetFolderLocation|GetSpecialFolderLocation|GetFolderPathAndSubDir|GetDesktopFolder|GetMalloc)\z/n)
          -0x7fffbffb         
        end
      when "ole32"
        -0x7ffbfeac if name.match?(/\ACo(CreateInstance(Ex)?|GetClassObject)\z/n)                      
      when /\Axinput/n
        1167 if name.start_with?("XInput") && name != "XInputEnable"                             
      when "winmm"
        167 if name.match?(/\Ajoy/in)                   
      end
    end

                                                                             
                                                                             
                                 
    def shim_class(dll, func)
      library = dll.to_s.b.sub(/\.dll\z/in, "")
      scope = shim_constant(Win32API_Impl, library)
      return nil unless scope.is_a?(Module)
      name = func.to_s.b
      found = shim_constant(scope, name) || shim_constant(scope, name + "A".b)
      found ||= shim_constant(scope, name.byteslice(0, name.bytesize - 1)) if name.match?(/.A\z/n)
      found.is_a?(Class) ? found : nil
    end

    def shim_constant(scope, name)
      return nil if name.empty?
      if name.match?(/\A[A-Z]\w*\z/n)
        return scope.const_get(name, false) if scope.const_defined?(name, false)
      end
      symbol = scope.constants(false).find { |constant| constant.to_s.casecmp?(name) }
      symbol && scope.const_get(symbol, false)
    end
  end

                                                                            
  module PointerPack
    def pack(template, *rest, **options)
      packed = super
      if template.is_a?(String) && (template.include?("p") || template.include?("P"))
        ZRGSS_Win32Compat.pin_pointers(self)
      end
      packed
    end
  end
  Array.prepend(PointerPack)

                                                                        
                                                                              
                                                                            
                                                                          
                                          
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
                                                                                                   
    LANGUAGES = {
      "en" => [0x0409, "English", "English", "US", { "GB" => 0x0809, "AU" => 0x0C09, "CA" => 0x1009, "NZ" => 0x1409, "IE" => 0x1809, "IN" => 0x4009, "SG" => 0x4809 }],
      "ja" => [0x0411, "Japanese", "\u65E5\u672C\u8A9E", "JP", {}],
      "ko" => [0x0412, "Korean", "\uD55C\uAD6D\uC5B4", "KR", {}],
      "zh" => [0x0804, "Chinese", "\u4E2D\u6587", "CN", { "TW" => 0x0404, "HK" => 0x0C04, "SG" => 0x1004, "MO" => 0x1404 }],
      "fr" => [0x040C, "French", "fran\u00E7ais", "FR", { "BE" => 0x080C, "CA" => 0x0C0C, "CH" => 0x100C }],
      "de" => [0x0407, "German", "Deutsch", "DE", { "CH" => 0x0807, "AT" => 0x0C07 }],
      "es" => [0x0C0A, "Spanish", "espa\u00F1ol", "ES", { "MX" => 0x080A, "AR" => 0x2C0A, "US" => 0x540A }],
      "it" => [0x0410, "Italian", "italiano", "IT", { "CH" => 0x0810 }],
      "pt" => [0x0416, "Portuguese", "portugu\u00EAs", "BR", { "PT" => 0x0816 }],
      "ru" => [0x0419, "Russian", "\u0440\u0443\u0441\u0441\u043A\u0438\u0439", "RU", {}],
      "pl" => [0x0415, "Polish", "polski", "PL", {}], "nl" => [0x0413, "Dutch", "Nederlands", "NL", { "BE" => 0x0813 }],
      "sv" => [0x041D, "Swedish", "svenska", "SE", {}], "da" => [0x0406, "Danish", "dansk", "DK", {}],
      "nb" => [0x0414, "Norwegian", "norsk", "NO", {}], "fi" => [0x040B, "Finnish", "suomi", "FI", {}],
      "tr" => [0x041F, "Turkish", "T\u00FCrk\u00E7e", "TR", {}], "cs" => [0x0405, "Czech", "\u010De\u0161tina", "CZ", {}],
      "hu" => [0x040E, "Hungarian", "magyar", "HU", {}], "el" => [0x0408, "Greek", "\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC", "GR", {}],
      "uk" => [0x0422, "Ukrainian", "\u0443\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430", "UA", {}],
      "ro" => [0x0418, "Romanian", "rom\u00E2n\u0103", "RO", {}], "th" => [0x041E, "Thai", "\u0E44\u0E17\u0E22", "TH", {}],
      "vi" => [0x042A, "Vietnamese", "Ti\u1EBFng Vi\u1EC7t", "VN", {}], "id" => [0x0421, "Indonesian", "Indonesia", "ID", {}],
      "ms" => [0x043E, "Malay", "Melayu", "MY", {}], "ar" => [0x0401, "Arabic", "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", "SA", {}],
      "he" => [0x040D, "Hebrew", "\u05E2\u05D1\u05E8\u05D9\u05EA", "IL", {}], "ca" => [0x0403, "Catalan", "catal\u00E0", "ES", {}]
    }.freeze
                                                                             
    ABBREVIATIONS = { 0x0409 => "ENU", 0x0809 => "ENG", 0x0C09 => "ENA", 0x1009 => "ENC", 0x0411 => "JPN", 0x0412 => "KOR",
                      0x0804 => "CHS", 0x0404 => "CHT", 0x0C04 => "ZHH", 0x1004 => "ZHI", 0x040C => "FRA", 0x0C0C => "FRC",
                      0x0407 => "DEU", 0x0C0A => "ESN", 0x080A => "ESM", 0x0410 => "ITA", 0x0416 => "PTB", 0x0816 => "PTG",
                      0x0419 => "RUS", 0x0415 => "PLK", 0x0413 => "NLD", 0x041F => "TRK" }.freeze
    LANGIDS = LANGUAGES.each_with_object({}) do |(language, (default, _, _, region, regions)), ids|
      ids[default] = [language, region]
      regions.each { |name, id| ids[id] ||= [language, name] }
    end.freeze
    DEFAULT_LOCALES = [0, 0x0400, 0x0800, 0x0C00, 0x1000].freeze

    class << self
                                                                            
      def parse(name)
        parts = name.to_s.split(/[-_.@]/)
        language = parts.shift.to_s.downcase
        language = "nb" if language == "no"
        entry = LANGUAGES[language]
        return nil unless entry
        script = parts.find { |part| part.match?(/\A[A-Za-z]{4}\z/) }.to_s.downcase
        region = parts.find { |part| part.match?(/\A(?:[A-Za-z]{2}|\d{3})\z/) }&.upcase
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
        when 0x0003 then [ABBREVIATIONS[id] || locale[0].upcase + locale[1][0].to_s, nil]                  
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
          ZRGSS_Win32Compat.write_buffer(target, [number].pack("L<"))
          return units
        end
        copy_name(value, buffer, capacity, wide)
      end

      def copy_name(value, buffer, capacity, wide)
        encoded = wide ? value.encode(Encoding::UTF_16LE).b : value.encode(Encoding::UTF_8).b
        units = encoded.bytesize / (wide ? 2 : 1) + 1
        return units if capacity.to_i.zero?
        return 0 if capacity.to_i < units
        written = wide ? ZRGSS_Win32Compat.copy_to_wide_buffer(buffer, value, units) : ZRGSS_Win32Compat.copy_to_buffer(buffer, encoded, units)
        written.zero? && units > 1 ? 0 : units
      end
    end
  end

                                                                      
                                                                      
                                                               
  module KeyboardLayout
    HKL = 0x04090409
                                                         
    SCANCODES = {
      0x08 => 0x0E, 0x09 => 0x0F, 0x0D => 0x1C, 0x10 => 0x2A, 0x11 => 0x1D, 0x12 => 0x38, 0x13 => 0x45, 0x14 => 0x3A,
      0x1B => 0x01, 0x20 => 0x39, 0x21 => 0x49, 0x22 => 0x51, 0x23 => 0x4F, 0x24 => 0x47, 0x25 => 0x4B, 0x26 => 0x48,
      0x27 => 0x4D, 0x28 => 0x50, 0x2C => 0x54, 0x2D => 0x52, 0x2E => 0x53, 0x5B => 0x5B, 0x5C => 0x5C, 0x5D => 0x5D,
      0x6A => 0x37, 0x6B => 0x4E, 0x6D => 0x4A, 0x6E => 0x53, 0x6F => 0x35, 0x90 => 0x45, 0x91 => 0x46,
      0xA0 => 0x2A, 0xA1 => 0x36, 0xA2 => 0x1D, 0xA3 => 0x1D, 0xA4 => 0x38, 0xA5 => 0x38,
      0xBA => 0x27, 0xBB => 0x0D, 0xBC => 0x33, 0xBD => 0x0C, 0xBE => 0x34, 0xBF => 0x35, 0xC0 => 0x29,
      0xDB => 0x1A, 0xDC => 0x2B, 0xDD => 0x1B, 0xDE => 0x28, 0xE2 => 0x56
    }.merge(
      "1234567890".each_char.each_with_index.to_h { |char, index| [char.ord, 0x02 + index] },
      "QWERTYUIOP".each_char.each_with_index.to_h { |char, index| [char.ord, 0x10 + index] },
      "ASDFGHJKL".each_char.each_with_index.to_h { |char, index| [char.ord, 0x1E + index] },
      "ZXCVBNM".each_char.each_with_index.to_h { |char, index| [char.ord, 0x2C + index] },
      (0..9).to_h { |digit| [0x60 + digit, [0x52, 0x4F, 0x50, 0x51, 0x4B, 0x4C, 0x4D, 0x47, 0x48, 0x49][digit]] },
      (0..11).to_h { |index| [0x70 + index, index < 10 ? 0x3B + index : 0x57 + index - 10] }
    ).freeze
    EXTENDED = [0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x2C, 0x2D, 0x2E, 0x5B, 0x5C, 0x5D, 0x6F, 0xA3, 0xA5].freeze
                                                                             
                                                  
    VIRTUAL_KEYS = SCANCODES.each_with_object({}) do |(vkey, scan), keys|
      next if EXTENDED.include?(vkey) || vkey.between?(0x60, 0x69) || vkey == 0x6E || vkey.between?(0xA0, 0xA5) || vkey == 0x90
      keys[scan] ||= vkey
    end.merge(0x47 => 0x24, 0x48 => 0x26, 0x49 => 0x21, 0x4B => 0x25, 0x4C => 0x0C, 0x4D => 0x27, 0x4F => 0x23,
              0x50 => 0x28, 0x51 => 0x22, 0x52 => 0x2D, 0x53 => 0x2E, 0x45 => 0x90, 0x56 => 0xE2).freeze
    SIDES = { 0x2A => 0xA0, 0x36 => 0xA1, 0x1D => 0xA2, 0xE01D => 0xA3, 0x38 => 0xA4, 0xE038 => 0xA5 }.freeze
                                                                
    CHARACTERS = {
      0x20 => [" ", " "], 0xBA => [";", ":"], 0xBB => ["=", "+"], 0xBC => [",", "<"], 0xBD => ["-", "_"],
      0xBE => [".", ">"], 0xBF => ["/", "?"], 0xC0 => ["`", "~"], 0xDB => ["[", "{"], 0xDC => ["\\", "|"],
      0xDD => ["]", "}"], 0xDE => ["'", "\""], 0xE2 => ["\\", "|"],
      0x6A => ["*", "*"], 0x6B => ["+", "+"], 0x6D => ["-", "-"], 0x6E => [".", "."], 0x6F => ["/", "/"],
      0x08 => ["\b", "\b"], 0x09 => ["\t", "\t"], 0x0D => ["\r", "\r"], 0x1B => ["\e", "\e"]
    }.merge("0123456789".each_char.zip(")!@\#$%^&*(".each_char).to_h { |digit, shifted| [digit.ord, [digit, shifted]] },
            (0..9).to_h { |digit| [0x60 + digit, [digit.to_s, digit.to_s]] }).freeze

    class << self
      def map_virtual_key(code, type)
        code = code.to_i & 0xffff
        case type.to_i
        when 0 then SCANCODES.fetch(code, 0)
        when 1 then VIRTUAL_KEYS.fetch(code, 0)
        when 2
          char = (0x41..0x5A).cover?(code) ? code.chr : CHARACTERS[code]&.first
          char ? char.ord : 0
        when 3 then SIDES[code] || (code > 0xff ? 0 : VIRTUAL_KEYS.fetch(code, 0))
        when 4
          scan = SCANCODES.fetch(code, 0)
          scan.zero? || !EXTENDED.include?(code) ? scan : 0xE000 | scan
        else 0
        end
      end

                                                                         
                                                                           
                                                                       
      def character(vkey, state)
        vkey = vkey.to_i & 0xff
        bits = state.is_a?(String) ? state.b : "".b
        down = ->(key) { (ZRGSS_Win32Compat.byte_at(bits, key) || 0) & 0x80 != 0 }
        shift = down.(0x10) || down.(0xA0) || down.(0xA1)
        control = down.(0x11) || down.(0xA2) || down.(0xA3)
        alt = down.(0x12) || down.(0xA4) || down.(0xA5)
        return nil if control && alt
        if (0x41..0x5A).cover?(vkey)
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
        region && region[0].b.byteslice(region[1], 256)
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
        position = ->(value) { (value + 32768).clamp(0, 65535) }
        buttons = 0
        BUTTONS.each_with_index { |button, bit| buttons |= 1 << bit if button(button) }
        hat = POV.fetch([button(11), button(12), button(13), button(14)], 0xFFFF)
        [position.(axis(0)), position.(axis(1)), (32768 + axis(4) - axis(5)).clamp(0, 65535),
         position.(axis(3)), position.(axis(2)), buttons, buttons.to_s(2).count("1"), hat]
      end

      def caps(wide)
        name = "ZScripter Controller"
        name = wide ? (name.encode(Encoding::UTF_16LE).b + "\0\0".b).ljust(64, "\0".b) : (name.b + "\0".b).ljust(32, "\0".b)
        empty = "\0".b * (wide ? 64 : 32)
                                                                                       
                                                                                                     
        [0, 0].pack("S<2") + name + [0, 65535, 0, 65535, 0, 65535, 10, 10, 1000, 0, 65535, 0, 65535, 0, 0, 0x37, 6, 5, 32].pack("L<19") +
          empty + "\0".b * (wide ? 520 : 260)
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

                                                                          
                                                                            
                                           
{ XBUTTON1: [0x05, nil], XBUTTON2: [0x06, nil], SNAPSHOT: [0x2C, :PRINTSCREEN],
  APPS: [0x5D, :APPLICATION], OEM_102: [0xE2, :NONUSBACKSLASH] }.each do |name, (vkey, scan)|
  next if Scancodes::WIN32.key?(name) || Scancodes::WIN32INV.key?(vkey)
  Scancodes::WIN32[name] = vkey
  Scancodes::WIN32INV[vkey] = name
  Scancodes::WIN2SDL[name] = scan if scan
end

                                                                            
                                         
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
  module MGC_FPLE
    class RenderFPLE
      def call(args)
        unless defined?(ZRGSS_Win32Compat::NATIVE_FPLE_NORMAL)
          raise RGSSError, 'Normal FPLE native renderer is unavailable'
        end
        ZRGSS_Win32Compat::NATIVE_FPLE_NORMAL.call(args)
      end
    end
    class RenderFPLErot
      def call(_args)
        raise RGSSError, 'FPLE rotation is not supported by the normal renderer'
      end
    end
  end
                                                                      
                                                                     
                                                                    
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
        ticks = Process.clock_gettime(Process::CLOCK_MONOTONIC, :nanosecond) / 100
        ZRGSS_Win32Compat.write_large_integer(args[0], ticks)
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
    %i[GetSystemDefaultLangID GetUserDefaultUILanguage GetSystemDefaultUILanguage GetUserDefaultLCID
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
        return 165 unless buffer && buffer.bytesize >= 52 && buffer.b.unpack1("L<") == 52
        ZRGSS_Win32Compat.write_buffer(buffer, ZRGSS_Win32Compat::Joystick.sample.insert(5, 0).pack("L<9") + [0, 0].pack("L<2"), 8)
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
        ZRGSS_Win32Compat.write_buffer(buffer, [x, y, z, buttons & 0xF].pack("L<4"))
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
        if path.match?(AUDIO_FILE)
          unless MciSendString.audio_logged
            MciSendString.audio_logged = true
            System.puts("[ZRGSS Win32] mciSendString: MCI audio is not played: #{path}")
          end
          return 0
        end
        return 0 unless command.match?(VIDEO_TYPE) || path.match?(VIDEO_FILE)
        __zrgss_report_unsupported_movie__(path) if respond_to?(:__zrgss_report_unsupported_movie__, true)
        274
      end

      private

      def command_text(value)
        return "" unless value.is_a?(String)
        bytes = value.b
        ZRGSS_Win32Compat.text(bytes.byteslice(0, bytes.index("\0") || bytes.bytesize))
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
        return 31 unless url.match?(URL) && defined?(ZRGSS_Win32Compat::NATIVE_LAUNCH)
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
        bytes = info.b
        layout = { 60 => ["L<", 12, 16, 32], 112 => ["Q<", 16, 24, 56] }[bytes.unpack1("L<")]
        return 0 unless layout && bytes.bytesize >= bytes.unpack1("L<")
        format, verb_at, file_at, result_at = layout
        verb, file = [verb_at, file_at].map { |offset| text(bytes.byteslice(offset, 8).unpack1(format)) }
        result = open(verb, file)
        ZRGSS_Win32Compat.write_buffer(info, [result].pack(format), result_at)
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
        folder && ZRGSS_Win32Compat.copy_to_buffer(args[1], folder, 260).positive? ? 1 : 0
      end
    end
    SHGetSpecialFolderPathA = SHGetSpecialFolderPath

    class SHGetSpecialFolderPathW
      def call(args)
        folder = ZRGSS_Win32Compat.special_folder(args[2])
        folder && ZRGSS_Win32Compat.copy_to_wide_buffer(args[1], folder, 260).positive? ? 1 : 0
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
        ZRGSS_Win32Compat.write_buffer(buffer, states.pack("C*").byteslice(0, [buffer.bytesize, 256].min))
        1
      end
    end

                                                                              
                                                   
    class GetCursorPos
      def call(args)
        ZRGSS_Win32Compat::WIN32_STATE.call(4, 0) if defined?(ZRGSS_Win32Compat::WIN32_STATE)
        buffer = ZRGSS_Win32Compat.mutable_buffer(args[0])
        return 0 unless buffer && buffer.bytesize >= 8
        ZRGSS_Win32Compat.write_buffer(buffer, [Input.mouse_x, Input.mouse_y].pack("l<2"))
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
        ZRGSS_Win32Compat.write_buffer(buffer, [ZRGSS_Win32Compat::KeyboardLayout::HKL].pack("L<"))
        1
      end
    end

    class GetKeyboardLayoutName
      def call(args)
        ZRGSS_Win32Compat.copy_to_buffer(args[0], "00000409", 9).positive? ? 1 : 0
      end
    end
    GetKeyboardLayoutNameA = GetKeyboardLayoutName

    class GetKeyboardLayoutNameW
      def call(args)
        ZRGSS_Win32Compat.copy_to_wide_buffer(args[0], "00000409", 9).positive? ? 1 : 0
      end
    end

    class MapVirtualKey
      def call(args)
        ZRGSS_Win32Compat::KeyboardLayout.map_virtual_key(args[0], args[1])
      end
    end
    %i[MapVirtualKeyA MapVirtualKeyW MapVirtualKeyEx MapVirtualKeyExA MapVirtualKeyExW].each { |name| const_set(name, MapVirtualKey) }

                                                                          
                                                                            
                                                                  
    class ToUnicode
      def call(args)
        return 0 if args[1].to_i & 0x8000 != 0
        char = ZRGSS_Win32Compat::KeyboardLayout.character(args[0], ZRGSS_Win32Compat::KeyboardLayout.state_buffer(args[2]))
        return 0 unless char && args[4].to_i.positive?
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
        ZRGSS_Win32Compat.write_buffer(buffer, [char.ord].pack("S<"))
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
          __zrgss_message_box__(caption.to_s.encode(Encoding::UTF_8), body.to_s.gsub("\r\n", "\n").encode(Encoding::UTF_8), buttons.join("\n"))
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
        return class_name.casecmp?("RGSS Player") ? 42 : 0 unless class_name.nil?
        return 42 if title.nil?
        window = System.respond_to?(:window_title) ? System.window_title.to_s : ""
        !window.empty? && ZRGSS_Win32Compat.ansi_text(title).casecmp?(window) ? 42 : 0
      rescue StandardError
        0
      end
    end
    remove_const(:FindWindowA) if const_defined?(:FindWindowA, false)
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
        rectangle = [0, 0, Graphics.width, Graphics.height].pack("l<4")
        ZRGSS_Win32Compat.write_buffer(buffer, rectangle)
        1
      end
    end

                                                                            
                                                                            
                                                  
    class GetClientRect
      def call(args)
        return 0 unless args[0].to_i == 42

        buffer, offset = ZRGSS_Win32Compat.output_region(args[1])
        return 0 unless buffer
        rectangle = [0, 0, Graphics.width, Graphics.height].pack("l<4")
        ZRGSS_Win32Compat.write_buffer(buffer, rectangle, offset)
        1
      end
    end

                                                                       
                                                                              
                                                                               
    if defined?(CFG) && [nil, true].include?(CFG.to_hash["legacyDesktopWorkArea"]) &&
        !const_defined?(:SystemParametersInfo, false)
      class SystemParametersInfo
        def call(args)
          return 0 unless args[0] == 0x30                  

          width = Graphics.display_pixel_width
          height = Graphics.display_pixel_height
          return 0 unless width.is_a?(Integer) && height.is_a?(Integer) &&
            width.between?(1, 0x7fffffff) && height.between?(1, 0x7fffffff)

          rectangle = [0, 0, width, height].pack("l<4")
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
  ini_path = CFG.to_hash.fetch('execName', 'Game').to_s + '.ini'
  api_methods = {
    get_string: lambda { |section, key|
                                                                      
      ZRGSS_Win32Compat.ansi_text(ZRGSS_Win32Compat.ini_read(ini_path, section, key, '').first)
    },
    get_int: lambda { |section, key|
                                                                          
      ZRGSS_Win32Compat.profile_int(ZRGSS_Win32Compat.ini_value(ini_path, section, key), 0)
    },
    set_string: lambda { |section, key, value|
      text = String.try_convert(value) || raise(TypeError, 'expected String INI value')
      ZRGSS_Win32Compat.ini_write(ini_path, section, key, text)
    },
    set_int: lambda { |section, key, value|
      integer = Integer.try_convert(value) || raise(TypeError, 'expected Integer INI value')
      ZRGSS_Win32Compat.ini_write(ini_path, section, key, integer.to_s)
    }
  }
  api_methods.each do |name, implementation|
    next if Kernel.respond_to?(name, true) || Kernel.method_defined?(name) || Kernel.private_method_defined?(name)
    Kernel.send(:define_method, name, &implementation)
    Kernel.send(:module_function, name)
  end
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
    @lock = Mutex.new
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
        return ''.b if value.nil? || value == 0
        return nil unless value.is_a?(String)

        bytes = value.b
        bytes.byteslice(0, bytes.index("\0") || bytes.bytesize)
      end

      def buffer(value, size)
        value = ZRGSS_Win32Compat.mutable_buffer(value)
        value if value.is_a?(String) && value.bytesize >= size
      end

      def uint32(value)
        value.is_a?(Integer) && value.between?(0, 0xffffffff)
      end

      def write_dword(target, value)
        ZRGSS_Win32Compat.write_buffer(target, [value].pack('L<'))
      end

                                                                                
      def admit(entry)
        return 0 if @handles.length >= MAX_HANDLES || @next_handle > 0x7fffffff

        handle = @next_handle
        @next_handle += 1
        @handles[handle] = entry
        handle
      end

      def open(args)
        return 0 unless args.length == 5
        agent, access, proxy, bypass, flags = args
        agent, proxy, bypass = c_string(agent), c_string(proxy), c_string(bypass)
                                                                             
                                                                          
                                                                               
        return 0 unless agent && proxy && bypass && [0, 1].include?(access) &&
          proxy.empty? && bypass.empty? && flags == 0 &&
          !agent.match?(/[\x00-\x1f\x7f]/)

        @lock.synchronize { admit(kind: :session, agent: agent) }
      end

      def connect(args)
        return 0 unless args.length == 8
        parent, server, port, user, password, service, flags, context = args
        server, user, password = c_string(server), c_string(user), c_string(password)
                                                                          
                                                                         
        return 0 unless server && server.match?(/\A[A-Za-z0-9][A-Za-z0-9.-]*\z/) &&
          uint32(port) && port <= 65535 && user == '' && password == '' &&
          service == 3 && [0, 1].include?(flags) && context == 0

        @lock.synchronize do
          root = @handles[parent]
          root && root[:kind] == :session ? admit(kind: :connection, parent: parent,
            server: server, port: port.zero? ? 80 : port) : 0
        end
      end

      def request_headers(value, length, agent)
        headers = agent.empty? ? {} : { 'User-Agent' => agent }
        return headers if length == 0
        return nil unless value.is_a?(String)

        bytes = if length == -1 || length == 0xffffffff
          c_string(value)
        elsif uint32(length) && length <= value.bytesize
          value.b.byteslice(0, length)
        end
        return nil unless bytes && !bytes.include?("\0")
        names = {}
        bytes.split("\r\n").each do |line|
          match = line.match(/\A([!#$%&'*+.^_`|~0-9A-Za-z-]+):[ \t]*([^\r\n]*)\z/)
          return nil unless match
          name, content = match.captures
          normalized = name.downcase
          return nil if names[normalized] || content.match?(/[\x00-\x08\x0a-\x1f\x7f]/)
          names[normalized] = true
          headers.delete_if { |key, _| key.casecmp?(name) }
          headers[name] = content
        end
        headers
      end

      def open_url(args)
        return 0 unless args.length == 6
        parent, url, header_text, header_length, flags, context = args
        url = c_string(url)
        return 0 unless url && uint32(flags) && (flags & ~NO_AUTO_REDIRECT).zero? && context == 0
        match = url.match(/\A(https?):\/\/(\[[0-9A-Fa-f:.]+\]|[A-Za-z0-9][A-Za-z0-9.-]*)(?::([0-9]+))?([\/?][^\x00-\x20\x7f#]*)?\z/)
        return 0 unless match && (!match[3] || match[3].to_i.between?(1, 65535))
        root = @lock.synchronize { @handles[parent] if @handles.length < MAX_HANDLES }
        return 0 unless root && root[:kind] == :session
        headers = request_headers(header_text, header_length, root[:agent])
        return 0 unless headers

                                                                            
                                                                           
                                                                           
        response = HTTPLite.get(url, headers, (flags & NO_AUTO_REDIRECT).zero?)
        return 0 unless response.is_a?(Hash) && response[:body].is_a?(String) &&
          response[:headers].is_a?(Hash) && response[:status].is_a?(Integer) &&
          response[:status].between?(100, 599)
        body = response[:body].b
        return 0 if body.bytesize > MAX_RESPONSE_BYTES
        @lock.synchronize do
                                                                              
                                                                              
          return 0 unless @handles[parent].equal?(root) &&
            @retained_bytes + body.bytesize <= MAX_RETAINED_BYTES
          handle = admit(kind: :request, parent: parent, body: body, cursor: 0,
            headers: response[:headers], status: response[:status])
          @retained_bytes += body.bytesize unless handle.zero?
          handle
        end
      end

      def read(args)
        return 0 unless args.length == 4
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
          bytes = entry[:body].byteslice(entry[:cursor], size) || ''.b
          ZRGSS_Win32Compat.write_buffer(target, bytes) unless bytes.empty?
          write_dword(count, bytes.bytesize)
          entry[:cursor] += bytes.bytesize
          1
        end
      end

      def query(args)
        return 0 unless args.length == 5
        handle, level, target, length, index = args
        length = buffer(length, 4)
        return 0 unless length && [5, 19].include?(level)
        capacity = length.unpack1('L<')
        index = nil if index.nil? || index == 0
        index = buffer(index, 4) if index
        return 0 if (!args[4].nil? && args[4] != 0 && !index) ||
          (index && (index.unpack1('L<') != 0 || index.equal?(length)))
        target = buffer(target, capacity)
        return 0 if target && (target.equal?(length) || target.equal?(index))
        @lock.synchronize do
          entry = @handles[handle]
          return 0 unless entry && entry[:kind] == :request
          value = if level == 19
            entry[:status].to_s
          else
            pair = entry[:headers].find { |name, _| name.is_a?(String) && name.casecmp?('Content-Length') }
            pair && pair[1]
          end
          return 0 unless value.is_a?(String)
          value = value.b
          return 0 if value.include?("\0") || value.bytesize >= 0xffffffff
          required = value.bytesize + 1
          if capacity < required || !target
            write_dword(length, required)
            return 0
          end
          ZRGSS_Win32Compat.write_buffer(target, value + "\0".b)
          write_dword(length, value.bytesize)
          write_dword(index, 1) if index
          1
        end
      end

      def close(args)
        return 0 unless args.length == 1
        @lock.synchronize do
          handle = args[0]
          return 0 unless @handles.key?(handle)
          children = @handles.keys.select { |key| @handles[key][:parent] == handle }
                                                                                
          ([handle] + children).each do |key|
            entry = @handles.delete(key)
            @retained_bytes -= entry[:body].bytesize if entry[:kind] == :request
          end
          1
        end
      end
    end
  end
end

                                                                             
                                                                             
                                                                        
def kappatalize(string)
  return string if string.empty?
  tail = string.byteslice(1, string.bytesize - 1) || ""
  string.byteslice(0, 1).upcase + tail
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
        define_method("#{kind}_fade") do |time|
          @native_audio["#{kind}_fade".to_sym].call(time)
        end
        define_method("#{kind}_stop") do
          @native_audio["#{kind}_stop".to_sym].call
          @sounds.delete(kind)
          nil
        end
        define_method("#{kind}_sound") { @sounds[kind] }
      end

      def se_stop
        @native_audio[:se_stop].call
      end
    end
  end
end

require File.join(File.dirname(__FILE__), 'kgl2_autoload.rb')
ZRGSS_Win32Compat::KGL2Autoload.configure(
  File.dirname(File.expand_path(__FILE__)),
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
        ZRGSS_Win32Compat.const_defined?(:WinInetHTTP, false)
                                                                           
      dll_impl = Win32API_Impl.const_get('Wininet') if Win32API_Impl.const_defined?('Wininet', false)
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
      System.puts("[Win32API] [#{@dll}:#{@func}] #{args.to_s}") unless @called
      @called = true
      return status
    end
    zrgss_upstream_wrap_call(*args)
  end
                                                        
  alias_method :Call, :call
end

                                                                 
require File.join(File.dirname(__FILE__), 'input_dll_compat.rb')

                                                                    
                                                                        
                                                                           
                                                                       
                                                                          
                                                                          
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
