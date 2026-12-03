# -*- coding: utf-8 -*-
                                                                            
                                                                      
 
                                                                           
                                                                               
                                                                              
                                                                             
                                                                            
                                                                        
                                                                         
                                                                         
                                                                          
                        
                                                                        
                                                                         
                                                                      
                                                                        
                                                                          
                                                                        
                                                                       
                                                                       
                                                                       
                                                                     
                                                                      
                                                                             
                                                                          
                                                               
module ZSTranslatedText
  ZWSP = [0x200b].pack('U')

                                                                    
                                                         
  def self.mark?(c)
    case c
    when 0x0300..0x036f, 0x0483..0x0489, 0x0591..0x05bd, 0x05bf, 0x05c1..0x05c2,
         0x05c4..0x05c5, 0x05c7, 0x0610..0x061a, 0x064b..0x065f, 0x0670,
         0x06d6..0x06dc, 0x06df..0x06e4, 0x06e7..0x06e8, 0x06ea..0x06ed,
         0x0a70..0x0a71, 0x0a75, 0x0d81..0x0d83, 0x0dca, 0x0dcf..0x0ddf, 0x0df2..0x0df3,
         0x0e31, 0x0e33..0x0e3a, 0x0e47..0x0e4e, 0x0eb1, 0x0eb3..0x0ebc, 0x0ec8..0x0ece,
         0x0f18..0x0f19, 0x0f35, 0x0f37, 0x0f39, 0x0f3e..0x0f3f, 0x0f71..0x0f84,
         0x0f86..0x0f87, 0x0f8d..0x0fbc, 0x0fc6, 0x102b..0x103e, 0x1056..0x1059,
         0x105e..0x1060, 0x1062..0x1064, 0x1067..0x106d, 0x1071..0x1074,
         0x1082..0x108d, 0x108f, 0x109a..0x109d, 0x17b4..0x17d3, 0x17dd,
         0x1a55..0x1a7f, 0x1ab0..0x1aff, 0x1dc0..0x1dff, 0x200c..0x200d,
         0x20d0..0x20ff, 0xa9e5, 0xaa7b..0xaa7d, 0xfe00..0xfe0f, 0xfe20..0xfe2f
      true
    when 0x0900..0x0d7f
                                                                      
      o = c & 0x7f
      o <= 3 || (o >= 0x3a && o <= 0x4f && o != 0x3d) || (o >= 0x51 && o <= 0x57) || o == 0x62 || o == 0x63
    else
      false
    end
  end

                                                                                 
  def self.joiner?(c)
    ((0x0900..0x0d7f) === c && c & 0x7f == 0x4d) || c == 0x0dca || c == 0x17d2 || c == 0x1039 ||
      c == 0x1a60 || c == 0x200d
  end

                                                                          
  def self.letter?(c)
    case c
    when 0x0964..0x0965, 0x0e2f, 0x0e46, 0x0e4f..0x0e5b, 0x0ec6, 0x0ed0..0x0edf, 0x104a..0x104f,
         0x17d4..0x17da, 0x17e0..0x17e9
      false
    when 0x0900..0x0dff, 0x0e01..0x0eff, 0x0f40..0x0f6c, 0x1000..0x109f, 0x1780..0x17ff, 0x1a20..0x1aaf
      !mark?(c)
    else
      false
    end
  end

                                                                        
  def self.leading_vowel?(c)
    (0x0e40..0x0e44) === c || (0x0ec0..0x0ec4) === c
  end

                                                                   
  def self.arabic_letter?(c)
    (0x0620..0x064a) === c || (0x066e..0x066f) === c || (0x0671..0x06d3) === c || c == 0x06d5 ||
      (0x06ee..0x06ef) === c || (0x06fa..0x06fc) === c || c == 0x06ff || (0x0750..0x077f) === c ||
      (0x08a0..0x08c9) === c
  end

                                                                        
                                             
  def self.cluster_size(cps)
    first = cps[0]
    return 1 if first.nil? || first < 0x80
    arabic = arabic_letter?(first)
    i = 1
    i += 1 if leading_vowel?(first) && cps[i] && letter?(cps[i])
    while i < cps.length
      c = cps[i]
      if mark?(c)
        i += 1
        i += 1 if joiner?(c) && cps[i] && letter?(cps[i])
      elsif arabic && arabic_letter?(c)
        i += 1
      else
        break
      end
    end
    i
  end

                                                             
  def self.step?(args)
    (args.length == 2 && args[0] == 0 && args[1] == 1) ||
      (args.length == 1 && args[0].is_a?(Regexp) && args[0].source == '.')
  end

                                                                           
                                     
  def self.complete(piece, rest)
    first = piece.unpack('U*')
    return piece unless first.length == 1 && first[0] >= 0x80
    following = rest.unpack('U16')
    count = cluster_size(first + following) - 1
    return piece if count <= 0
                                                                      
    piece << rest.__send__(:zs_translated_slice!, 0, following[0, count].pack('U*').length)
    piece
  rescue ArgumentError, RangeError
    piece
  end

                                                                        
                                                                           
                                                                          
  def self.clusters(chars)
    cps = chars.map do |ch|
      u = ch.unpack('U*')
      return chars unless u.length == 1
      u[0]
    end
    out = []
    i = 0
    while i < chars.length
      size = cluster_size(cps[i, 24])
      out << chars[i, size].join('')
      i += size
    end
    out
  rescue ArgumentError, RangeError
    chars
  end

                                                                             
                                                                       

                                                                
  def self.step_width(bitmap, text)
    cps = text.unpack('U*')
    width = 0
    i = 0
    while i < cps.length
      size = cluster_size(cps[i, 24])
      piece = cps[i, size].pack('U*')
      width += bitmap.text_size(piece).width unless piece == ZWSP
      i += size
    end
    width
  end

                                                                         
                                                                           
                                   
  def self.break_before?(window, c, text, pos)
    return false unless pos.is_a?(Hash) && pos[:x].is_a?(Numeric) && pos[:new_x].is_a?(Numeric)
    return false if pos[:x] <= pos[:new_x] || !c.is_a?(String) || c.empty? || c < ' '
    limit = window.contents.width
    if c == ' ' || c == ZWSP
      word = ''
      text.each_char do |ch|
        break if ch == ' ' || ch == ZWSP || ch < ' '
        word << ch
      end
      return false if word.empty?
      space = c == ' ' ? window.text_size(' ').width : 0
      pos[:x] + space + step_width(window.contents, word) > limit
    else
      pos[:x] + window.text_size(c).width > limit
    end
  rescue StandardError
    false
  end

                                                                       
                                                                          
                                                                     
                                                             
  def self.rewrap(text, bitmap, limit, newline, xp)
    return text unless text.is_a?(String) && limit > 0
    changed = false
    lines = text.split(newline, -1).map do |line|
      wrapped = wrap_line(line, bitmap, limit, newline, xp)
      changed = true unless wrapped.equal?(line)
      wrapped
    end
    changed ? lines.join(newline) : text
  rescue StandardError
    text
  end

                                                                       
                                                                            
                                                             
  def self.wrap_line(line, bitmap, limit, newline, xp)
    units = units_of(line, xp)
    units.each { |u| u << (u[1] && u[0] != ZWSP ? bitmap.text_size(u[0]).width : 0) }
    return line if units.inject(0) { |sum, u| sum + u[2] } <= limit
    out = []
    x = 0
    last = nil
    units.each do |unit|
      out << unit
      x += unit[2]
      next unless unit[1]
      if unit[0] == ' ' || unit[0] == ZWSP
        last = out.length - 1
        next
      end
      next if x <= limit
      if last
                                                                             
        out[last] = [newline, false, 0]
        x = out[last + 1..-1].inject(0) { |sum, u| sum + u[2] }
        last = nil
        next if x <= limit
      end
                                                              
      next if x == unit[2]
      out.insert(out.length - 1, [newline, false, 0])
      x = unit[2]
    end
    out.map { |u| u[0] }.join('')
  end

                                                                         
  def self.units_of(line, xp)
    cps = line.unpack('U*')
    units = []
    i = 0
    while i < cps.length
      c = cps[i]
      size = 1
      shown = false
      tag = xp == :tags && c == 0x3c ? tag_size(cps, i) : 0
      if tag > 0
        size = tag
      elsif xp == true && c == 0x5c
                                                                      
        size += 1 while cps[i + size] && ((0x41..0x5a) === cps[i + size] || (0x61..0x7a) === cps[i + size])
        size = 2 if size == 1 && cps[i + 1] == 0x5c
        if cps[i + size] == 0x5b
          close = (i + size...cps.length).find { |m| cps[m] == 0x5d }
          size = close - i + 1 if close
        end
      elsif c == 0x01 && cps[i + 1] == 0x5b
        close = (i...cps.length).find { |m| cps[m] == 0x5d }
        size = close - i + 1 if close
      elsif c >= 0x20
        size = cluster_size(cps[i, 24])
        shown = true
      end
      units << [cps[i, size].pack('U*'), shown]
      i += size
    end
    units
  end

                                                                         
                          
  def self.tag_size(cps, i)
    first = cps[i + 1]
    first = cps[i + 2] if first == 0x2f
    return 0 unless first && ((0x41..0x5a) === first || (0x61..0x7a) === first)
    j = i + 1
    while j < cps.length && j < i + 64
      return j - i + 1 if cps[j] == 0x3e
      return 0 if cps[j] == 0x3c || cps[j] == 0x0a
      j += 1
    end
    0
  end

                                                                         
                                                                      
  def self.unspaced?(text)
    text.unpack('U*').any? do |c|
      c == 0x200b || (0x0e01..0x0eff) === c || (0x1000..0x109f) === c ||
        (0x1780..0x17ff) === c || (0x1a20..0x1aaf) === c
    end
  rescue ArgumentError, RangeError
    false
  end

                                                                           
                                                                           
                                                                        
                                                                          
                                                                         
                                                       
  def self.wrap_tagged(text, bitmap, limit)
    return text unless text.is_a?(String) && limit > 0 && unspaced?(text)
    changed = false
    parts = text.split(/(\n|<br>)/i).map do |part|
      next part if part == "\n" || part =~ /\A<br>\z/i
      wrapped = wrap_line(part, bitmap, limit, "\n", :tags)
      changed = true unless wrapped.equal?(part)
      wrapped
    end
    changed ? parts.join('') : text
  rescue StandardError
    text
  end

                                                                         
                                                                       
                               
  def self.pages(text, lines)
    all = text.split("\n", -1)
    return [text] if lines < 1 || all.length <= lines
    out = []
    color = nil
    all.each_slice(lines) do |slice|
      page = slice.join("\n")
      out << (color ? color + page : page)
      code = page.scan(/\\[Cc]\[\d+\]/).last
      color = code if code
    end
    out
  end

                                                                             

  @installed = false

  def self.defined_method?(name)
    Object.method_defined?(name) || Object.private_method_defined?(name)
  end

                                                                          
                                                               
  PREPARED_LANGUAGE = ::ZRGSSHost.options["zrgssTextLanguage"].to_s
  PREPARED_TRANSLATING = !PREPARED_LANGUAGE.empty?
  TRANSLATING = PREPARED_TRANSLATING
                                                                          
  PLAYER_SCALE = ::ZRGSSHost.respond_to?(:player_text_scale) ? ::ZRGSSHost.method(:player_text_scale) : nil

  def self.player_text_scale
    PLAYER_SCALE ? PLAYER_SCALE.call : 1
  end

  def self.translating?
    PREPARED_TRANSLATING || (defined?(ZSLiveTranslation) && ZSLiveTranslation.active?)
  end

  def self.rtl_language?
    return true if defined?(ZSLiveTranslation) && ZSLiveTranslation.active? && ZSLiveTranslation.rtl?
    return false if PREPARED_LANGUAGE.empty?
    PREPARED_LANGUAGE.downcase =~ /\A(ar|he|iw|fa|ur|ps|yi|sd|ug|ckb|dv)($|[-_])/ ? true : false
  end

  def self.has_rtl?(text)
    return false unless text.is_a?(String) && !text.empty?
    text.unpack('U*').any? do |cp|
      (cp >= 0x0590 && cp <= 0x08ff) || (cp >= 0xfb1d && cp <= 0xfdff) || (cp >= 0xfe70 && cp <= 0xfeff)
    end
  rescue ArgumentError, RangeError
    false
  end

  def self.per_char_sprite_effect?(win)
    win.instance_variable_defined?(:@character_sprites) ||
      win.instance_variable_defined?(:@letter_sprites) ||
      win.instance_variable_defined?(:@char_sprites) ||
      win.respond_to?(:get_empty_sprite, true)
  end

  def self.wrap_bitmap?(bitmap)
    translating? || (wrapping? && bitmap && bitmap.instance_variable_get(:@zs_dialogue_row_height))
  end

  def self.wrapping?
    translating? || player_text_scale != 1
  end

                                                                         
                                                                          
  def self.mark_message_bitmap(klass, row)
    return unless klass.method_defined?(:contents)
    klass.class_eval do
      alias_method :zs_message_contents, :contents
      define_method(:contents) do
        bitmap = zs_message_contents
        bitmap.instance_variable_set(:@zs_dialogue_row_height, row) if bitmap
        bitmap
      end
    end
  end

  def self.install_essentials
    if defined_method?(:getFormattedText) && !defined_method?(:zs_translated_getFormattedText)
      Object.class_eval do
        alias_method :zs_translated_getFormattedText, :getFormattedText
        def getFormattedText(bitmap, xDst, yDst, widthDst, heightDst, text, lineheight = 32,
                             newlineBreaks = true, explicitBreaksOnly = false, *rest)
          if ZSTranslatedText.wrap_bitmap?(bitmap) && newlineBreaks && !explicitBreaksOnly && bitmap && !bitmap.disposed? && widthDst.is_a?(Numeric)
                                                            
            text = ZSTranslatedText.wrap_tagged(text, bitmap, widthDst - 4)
          end
          zs_translated_getFormattedText(bitmap, xDst, yDst, widthDst, heightDst, text, lineheight,
                                         newlineBreaks, explicitBreaksOnly, *rest)
        end
        private :getFormattedText
      end
    end
    if defined_method?(:getLineBrokenChunks) && !defined_method?(:zs_translated_getLineBrokenChunks)
      Object.class_eval do
        alias_method :zs_translated_getLineBrokenChunks, :getLineBrokenChunks
        def getLineBrokenChunks(bitmap, value, width, *rest)
          if ZSTranslatedText.wrap_bitmap?(bitmap) && bitmap && !bitmap.disposed? && width.is_a?(Numeric)
            value = ZSTranslatedText.wrap_tagged(value, bitmap, width - 4)
          end
          zs_translated_getLineBrokenChunks(bitmap, value, width, *rest)
        end
        private :getLineBrokenChunks
      end
    end
  rescue StandardError, ScriptError => error
    warn "ZRGSS translated text: Essentials wrap not installed (#{error.class}: #{error.message})"
  end

                                                                           
                                      
  def self.install(force = false)
    return if @installed
    unless force
      scene = defined?(SceneManager) && SceneManager.respond_to?(:scene) ? SceneManager.scene : $scene
                                                                         
      return if scene.nil? && !defined?(Window_AdvancedTextPokemon)
    end
    return unless defined?(Window_Base) || defined?(Window_Message) || defined?(Window_AdvancedTextPokemon)
    @installed = true
    if defined?(Window_AdvancedTextPokemon)
      mark_message_bitmap(Window_AdvancedTextPokemon, 32)
      if Window_AdvancedTextPokemon.method_defined?(:moveCursor)
        Window_AdvancedTextPokemon.class_eval do
          alias_method :zs_authored_move_cursor, :moveCursor
          def moveCursor(*args)
            sprite = @pausesprite
            previous = @zs_pause_transform
            if sprite && previous && sprite.equal?(previous[0]) &&
                sprite.zoom_x == previous[3] && sprite.zoom_y == previous[4]
              sprite.zoom_x, sprite.zoom_y = previous[1], previous[2]
            end
            @zs_pause_transform = nil
            result = zs_authored_move_cursor(*args)
            sprite = @pausesprite
            return result unless sprite && sprite.respond_to?(:zoom_x=) && sprite.respond_to?(:framewidth)
            return result if ZSTranslatedText.player_text_scale == 1
            bitmap = contents
            return result unless bitmap && !bitmap.disposed? && bitmap.respond_to?(:__zs_dialogue_scale)
            scale = bitmap.__zs_dialogue_scale
            return result if scale == 1
            base_x, base_y = sprite.zoom_x, sprite.zoom_y
            sprite.zoom_x, sprite.zoom_y = base_x * scale, base_y * scale
            @zs_pause_transform = [sprite, base_x, base_y, sprite.zoom_x, sprite.zoom_y]
                                                                            
                                                                         
            mode = (@cursorMode == 0 && !@endOfText) ? 2 : @cursorMode
            dx = (sprite.framewidth * (sprite.zoom_x - base_x)).round
            dy = (sprite.frameheight * (sprite.zoom_y - base_y)).round
            sprite.x -= dx if mode == 1
            sprite.x -= dx / 2 if mode == 2
            sprite.y -= dy if mode == 1 || mode == 2
            result
          end
        end
      end
    end
    install_essentials
    return unless defined?(Window_Message)
    ace = Window_Message.method_defined?(:process_character) && Window_Message.method_defined?(:process_new_line)
    mark_message_bitmap(Window_Message, ace ? 0 : (Window_Message.method_defined?(:update_message) ? 24 : 32))
    if ace && Window_Message.method_defined?(:calc_line_height)
      Window_Message.class_eval do
        alias_method :zs_authored_line_height, :calc_line_height
        def calc_line_height(*args)
          height = zs_authored_line_height(*args)
          scale = ZSTranslatedText.player_text_scale
          (height * scale).ceil
        end
      end
    end
    if Window_Message.method_defined?(:process_character) && Window_Message.method_defined?(:process_new_line)
      Window_Message.class_eval do
        alias_method :zs_translated_process_character, :process_character
        def process_character(c, text, pos)
          if c == "\n" || c == "\f"
            @zs_rtl_line = false
          elsif ZSTranslatedText.translating? && (ZSTranslatedText.rtl_language? || ZSTranslatedText.has_rtl?(c))
            @zs_rtl_line = true
          end
          if ZSTranslatedText.wrapping? && ZSTranslatedText.break_before?(self, c, text, pos)
            space = c == ' ' || c == ZSTranslatedText::ZWSP
            @zs_rtl_line = false
            process_new_line(space ? text : c + text, pos)
            return if space
          end
          zs_translated_process_character(c, text, pos)
        end
      end
      if Window_Message.method_defined?(:process_normal_character) && !Window_Message.method_defined?(:zs_translated_process_normal_character)
        Window_Message.class_eval do
          alias_method :zs_translated_process_normal_character, :process_normal_character
          def process_normal_character(c, pos)
                                                                              
                                                                                
                                                                                  
                                                                                  
                                                                              
                                                            
            if ZSTranslatedText.translating? && ZSTranslatedText.per_char_sprite_effect?(self)
              wide = c.is_a?(String) && pos.is_a?(Hash) && pos[:height].is_a?(Numeric) &&
                     pos[:height] > 0 && respond_to?(:text_size) && text_size(c).width > pos[:height]
              if @zs_rtl_line || ZSTranslatedText.has_rtl?(c) || wide
                was_fast = @show_fast
                @show_fast = true
                begin
                  zs_translated_process_normal_character(c, pos)
                ensure
                  @show_fast = was_fast
                end
                wait_for_one_character if !was_fast && respond_to?(:wait_for_one_character, true)
                return
              end
            end
            zs_translated_process_normal_character(c, pos)
          end
        end
      end
    elsif Window_Message.method_defined?(:start_message) && Window_Message.method_defined?(:update_message)
      Window_Message.class_eval do
        alias_method :zs_translated_start_message, :start_message
        def start_message
          zs_translated_start_message
          if ZSTranslatedText.wrapping? && $game_message.choice_max == 0 && $game_message.num_input_variable_id == 0
            x = instance_variable_get(:@contents_x).to_i
            @text = ZSTranslatedText.rewrap(@text, contents, contents.width - x, "\x00", false)
          end
        end
      end
    elsif Window_Message.method_defined?(:refresh) && ($rgss_version == 1 || $game_temp.respond_to?(:message_text))
      Window_Message.class_eval do
        alias_method :zs_translated_refresh, :refresh
        def refresh(*args, &block)
          @zs_translated_pages = nil
          text = $game_temp.message_text if $game_temp.respond_to?(:message_text)
          if ZSTranslatedText.wrapping? && text.is_a?(String) && $game_temp.choice_max == 0 && $game_temp.num_input_variable_id == 0
            wrapped = ZSTranslatedText.rewrap(text, contents, contents.width - 8, "\n", true)
            unless wrapped.equal?(text)
                                                                         
                                                          
              pages = ZSTranslatedText.pages(wrapped, contents.height / 32)
              wrapped = pages.shift
              @zs_translated_pages = pages unless pages.empty?
            end
            $game_temp.message_text = wrapped
          end
          zs_translated_refresh(*args, &block)
        end
      end
      if Window_Message.method_defined?(:terminate_message)
        Window_Message.class_eval do
          alias_method :zs_translated_terminate_message, :terminate_message
                                                                        
                                                      
          def terminate_message
            pages = @zs_translated_pages
            @zs_translated_pages = nil
            if pages && !pages.empty? && $game_temp.message_text
              self.pause = false
              $game_temp.message_text = pages.shift
              zs_translated_refresh
              @zs_translated_pages = pages unless pages.empty?
              return
            end
            zs_translated_terminate_message
          end

                                                                         
          alias_method :zs_translated_dispose, :dispose
          def dispose
            @zs_translated_pages = nil
            zs_translated_dispose
          end
        end
      end
    end
  rescue StandardError, ScriptError => error
    warn "ZRGSS translated text: window wrap not installed (#{error.class}: #{error.message})"
  end
end

class String
  alias_method :zs_translated_slice!, :slice!
  def slice!(*args)
    piece = zs_translated_slice!(*args)
    return piece if piece.nil? || empty? || !ZSTranslatedText.translating? || !ZSTranslatedText.step?(args)
    ZSTranslatedText.complete(piece, self)
  end

  alias_method :zs_translated_scan, :scan
  def scan(*args, &block)
    unless ZSTranslatedText.translating? && block.nil? && args.length == 1 && args[0].is_a?(Regexp) && args[0].source == '.'
      return zs_translated_scan(*args, &block)
    end
    ZSTranslatedText.clusters(zs_translated_scan(*args))
  end
end

class << Graphics
  alias_method :zs_translated_update, :update
  def update(*args)
    ZSTranslatedText.install
    ZSLiveTranslation.install if defined?(ZSLiveTranslation)
    zs_translated_update(*args)
  end

  if method_defined?(:freeze)
    alias_method :zs_translated_freeze, :freeze
    def freeze(*args)
      ZSTranslatedText.install(true)
      ZSLiveTranslation.install(true) if defined?(ZSLiveTranslation)
      zs_translated_freeze(*args)
    end
  end

  if method_defined?(:transition)
    alias_method :zs_translated_transition, :transition
    def transition(*args)
      ZSTranslatedText.install(true)
      ZSLiveTranslation.install(true) if defined?(ZSLiveTranslation)
      zs_translated_transition(*args)
    end
  end
end

if Kernel.respond_to?(:rgss_main) || Kernel.private_method_defined?(:rgss_main)
  module Kernel
    alias_method :zs_translated_rgss_main, :rgss_main
    def rgss_main(*args, &block)
      ZSTranslatedText.install(true)
      ZSLiveTranslation.install(true) if defined?(ZSLiveTranslation)
      zs_translated_rgss_main(*args, &block)
    end
    module_function :rgss_main
  end
end
