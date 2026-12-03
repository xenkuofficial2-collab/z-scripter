# -*- coding: utf-8 -*-
                                                                          
                                                                       
 
               
                                                                                   
                                                                                 
                                                                                  
                                                                                     
                                                                                     
                                                                                     
                                                                               
                                   
module ZSLiveTranslation
  RULE_DEFAULT = 0
  RULE_SPEAKER = 7                         

                                                           
                                                      
  ENTRY_DIALOGUE = 0
  ENTRY_SPEAKER = 1
  ENTRY_CHOICE = 2
  ENTRY_UI = 3
  ENTRY_SCROLL = 0

  MAX_WAIT_FRAMES = 900
  CONFIRM_SKIP_GRACE_FRAMES = 8
  MAX_PRODUCED_CACHE = 4096

  HOST_STATUS = ::ZRGSSHost.respond_to?(:translation_status) ? ::ZRGSSHost.method(:translation_status) : nil
  HOST_LOOKUP = ::ZRGSSHost.respond_to?(:translation_lookup) ? ::ZRGSSHost.method(:translation_lookup) : nil
  HOST_REQUEST_UNIT = ::ZRGSSHost.respond_to?(:translation_request_unit) ? ::ZRGSSHost.method(:translation_request_unit) : nil
  HOST_REQUEST_OPTIONS = ::ZRGSSHost.respond_to?(:translation_request_options) ? ::ZRGSSHost.method(:translation_request_options) : nil
  HOST_POLL_ANSWER = ::ZRGSSHost.respond_to?(:translation_poll_answer) ? ::ZRGSSHost.method(:translation_poll_answer) : nil
  HOST_CANCEL = ::ZRGSSHost.respond_to?(:translation_cancel) ? ::ZRGSSHost.method(:translation_cancel) : nil
  HOST_QUEUE_UI = ::ZRGSSHost.respond_to?(:translation_queue_ui) ? ::ZRGSSHost.method(:translation_queue_ui) : nil
  HOST_RECORD_RECENT = ::ZRGSSHost.respond_to?(:translation_record_recent) ? ::ZRGSSHost.method(:translation_record_recent) : nil
  HOST_PARSE_JSON = ::ZRGSSHost.respond_to?(:parse_json) ? ::ZRGSSHost.method(:parse_json) : nil

  @installed = false
  @waiting = false
  @in_ui_draw = false
  @live_enabled = false
  @display_translated = false
  @generation = 0
  @cache_revision = 0
  @target_language = ''
  @status_frame = -1
  @produced = {}

  def self.available?
    !HOST_STATUS.nil?
  end

  def self.parse_json(text)
    return nil unless text.is_a?(String) && !text.empty?
    if HOST_PARSE_JSON
      HOST_PARSE_JSON.call(text)
    elsif defined?(JSON)
      JSON.parse(text)
    else
      nil
    end
  rescue StandardError
    nil
  end

  def self.refresh_status!(force = false)
    return false unless HOST_STATUS
    frame = Graphics.respond_to?(:frame_count) ? Graphics.frame_count : -1
    return @live_enabled if !force && frame >= 0 && frame == @status_frame
    @status_frame = frame
    raw = HOST_STATUS.call
    data = parse_json(raw)
    if data.is_a?(Hash)
      new_gen = data['generation'].to_i
      if new_gen != @generation
        @produced.clear
        @generation = new_gen
      end
      @live_enabled = data['live_enabled'] == true
      @display_translated = data['display_translated'] == true
      @cache_revision = data['cache_revision'].to_i
      @target_language = data['target_language'].to_s
    end
    @live_enabled
  rescue StandardError
    false
  end

  def self.enabled?
    refresh_status!
    @live_enabled
  end

  def self.active?
    refresh_status!
    @live_enabled && @display_translated
  end

  def self.display_translated?
    @display_translated
  end

  def self.generation
    @generation
  end

  def self.cache_revision
    refresh_status!
    @cache_revision
  end

  def self.display_key
    refresh_status!
    (@generation << 1) | ((@live_enabled && @display_translated) ? 1 : 0)
  end

  def self.target_language
    @target_language
  end

  def self.rtl?
    lang = @target_language.downcase
    return false if lang.empty?
    lang =~ /\A(ar|he|iw|fa|ur|ps|yi|sd|ug|ckb|dv)($|[-_])/ ? true : false
  end

  def self.has_rtl?(text)
    return false unless text.is_a?(String) && !text.empty?
    text.unpack('U*').any? do |cp|
      (cp >= 0x0590 && cp <= 0x08ff) || (cp >= 0xfb1d && cp <= 0xfdff) || (cp >= 0xfe70 && cp <= 0xfeff)
    end
  rescue ArgumentError, RangeError
    false
  end

  def self.waiting?
    @waiting
  end

  def self.remember_produced(text)
    return unless text.is_a?(String) && !text.empty?
    @produced.clear if @produced.length >= MAX_PRODUCED_CACHE
    @produced[text] = true
  end

  def self.produced?(text)
    @produced.key?(text)
  end

                                                                            
                                                                              
                                                       
  def self.extract_speaker_tag(text)
    return [nil, nil, nil, text] unless text.is_a?(String) && !text.empty?
    if text =~ /\A(\\[Nn][CcRr]?<)([^>\r\n]+)(>\s*\n?)(.*)\z/m
      return [$1, $2, $3, $4]
    end
    if text =~ /\A(\\[Ll]\[)([^\]\r\n]+)(\]\s*\n?)(.*)\z/m
      return [$1, $2, $3, $4]
    end
    [nil, nil, nil, text]
  end

                                                                       
  def self.plain_text_for_recent(text)
    return '' unless text.is_a?(String)
    s = text.dup
    s.gsub!(/\\[Nn][CcRr]?<[^>]*>/, '')
    s.gsub!(/\\[Ll]\[[^\]]*\]/, '')
    s.gsub!(/\\[A-Za-z]+\[[^\]]*\]/, '')
    s.gsub!(/\\[\.\|\!\^\>\<\$\\\{\}]/, '')
    s.gsub!(/\x01\[[^\]]*\]/, '')
    s.gsub!(/<\/?[A-Za-z][A-Za-z0-9]*(?:=[^>]*)?>/, '')
    s.gsub!(/\x00/, "\n")
    s.gsub!([0x200b].pack('U'), '')
    s.strip
  rescue StandardError
    text.to_s
  end

  def self.record_recent(speaker, text)
    return unless HOST_RECORD_RECENT
    clean = plain_text_for_recent(text)
    return if clean.empty?
    clean_speaker = speaker.is_a?(String) ? plain_text_for_recent(speaker) : ''
    HOST_RECORD_RECENT.call(clean_speaker, clean)
  rescue StandardError
    nil
  end

                                                                         
                                                             
  def self.translatable_ui_text?(text)
    return false unless text.is_a?(String)
    s = text.strip
    return false if s.empty? || s.length > 512
    return false if produced?(text) || produced?(s)
                                                           
    stripped = plain_text_for_recent(s)
    return false if stripped.empty?
                                                                            
    return false if stripped =~ /\A[\d\s\.,:;\/\+\-\*=\(\)\[\]\{\}\<\>\!\?\@\#\$\%\^\&\_\|\~\`\'\"\\]+\z/
                                                           
    return false if stripped.length == 1 && stripped.unpack('C')[0].to_i < 128
                                                                                         
    return false if stripped =~ /\A(HP|MP|SP|TP|LV|Lv|GP|XP|AP|EP|PP|OK|NO)\z/
    true
  rescue StandardError
    false
  end

                                                                             
                                            
                                                                             

  def self.active_interpreter
    candidates = []
    if defined?($game_troop) && $game_troop && $game_troop.respond_to?(:interpreter)
      candidates << $game_troop.interpreter
    end
    if defined?($game_map) && $game_map && $game_map.respond_to?(:interpreter)
      candidates << $game_map.interpreter
    end
    if defined?($game_system) && $game_system
      candidates << $game_system.battle_interpreter if $game_system.respond_to?(:battle_interpreter)
      candidates << $game_system.map_interpreter if $game_system.respond_to?(:map_interpreter)
    end
    candidates.each do |interp|
      next unless interp
      if interp.respond_to?(:running?) && !interp.running?
        next
      end
                                                                             
      depth = 0
      while depth < 8
        child = interp.instance_variable_get(:@child_interpreter)
        break unless child
        break if child.respond_to?(:running?) && !child.running?
        interp = child
        depth += 1
      end
      list = interp.instance_variable_get(:@list)
      return interp if list.is_a?(Array) && !list.empty?
    end
    nil
  rescue StandardError
    nil
  end

  def self.predict_upcoming(max_count = 4)
    interp = active_interpreter
    return [[], []] unless interp
    list = interp.instance_variable_get(:@list)
    idx = interp.instance_variable_get(:@index).to_i
    return [[], []] unless list.is_a?(Array) && idx >= 0

    next_texts = []
    next_speakers = []
    i = idx + 1
    limit = idx + 48
    limit = list.length if limit > list.length

    while i < limit && next_texts.length < max_count
      cmd = list[i]
      break unless cmd && cmd.respond_to?(:code)
      code = cmd.code
      params = cmd.respond_to?(:parameters) ? cmd.parameters : []

      if code == 101
        lines = []
                                                                          
                                                           
        if $rgss_version == 1 && params.is_a?(Array) && params[0].is_a?(String)
          lines << params[0]
        end
        j = i + 1
        while j < list.length && list[j] && list[j].code == 401
          p401 = list[j].parameters
          lines << p401[0] if p401.is_a?(Array) && p401[0].is_a?(String)
          j += 1
        end
        i = j
        joined = lines.join("\n")
        unless joined.strip.empty?
          _, sp, _, body = extract_speaker_tag(joined)
          next_texts << (sp ? body : joined)
          next_speakers << sp
        end
        next
      elsif code == 105
        lines = []
        j = i + 1
        while j < list.length && list[j] && list[j].code == 405
          p405 = list[j].parameters
          lines << p405[0] if p405.is_a?(Array) && p405[0].is_a?(String)
          j += 1
        end
        i = j
        joined = lines.join("\n")
        unless joined.strip.empty?
          next_texts << joined
          next_speakers << nil
        end
        next
      elsif code == 102
        if params.is_a?(Array) && params[0].is_a?(Array)
          params[0].each do |choice|
            break if next_texts.length >= max_count
            next unless choice.is_a?(String) && !choice.strip.empty?
            next_texts << choice
            next_speakers << nil
          end
        end
        i += 1
        next
      elsif code == 115 || code == 201
        break
      elsif (code == 111 || code == 112 || code == 117) && !next_texts.empty?
        break
      end
      i += 1
    end

    [next_texts, next_speakers]
  rescue StandardError
    [[], []]
  end

                                                                             
                                                       
                                                                             

  def self.skip_pressed?(frames_waited)
    return false unless defined?(Input)
    return true if defined?(Input::B) && Input.respond_to?(:trigger?) && Input.trigger?(Input::B)
    if frames_waited >= CONFIRM_SKIP_GRACE_FRAMES
      return true if defined?(Input::C) && Input.respond_to?(:trigger?) && Input.trigger?(Input::C)
    end
    if Input.respond_to?(:triggerex?)
      return true if Input.triggerex?(0x1B)         
    end
    false
  rescue StandardError
    false
  end

  def self.await_answer(serial, expected_gen)
    return nil if serial.nil? || serial == 0 || !HOST_POLL_ANSWER
    prev_waiting = @waiting
    @waiting = true
    frames = 0
    begin
      while frames < MAX_WAIT_FRAMES
        raw = HOST_POLL_ANSWER.call(serial)
        if raw.is_a?(String) && !raw.empty?
          return parse_json(raw)
        end
        refresh_status!(true)
        unless @live_enabled && @generation == expected_gen
          HOST_CANCEL.call(serial) if HOST_CANCEL
          return nil
        end
        if frames > 0 && skip_pressed?(frames)
          HOST_CANCEL.call(serial) if HOST_CANCEL
          return nil
        end
        Graphics.update if defined?(Graphics) && Graphics.respond_to?(:update)
        Input.update if defined?(Input) && Input.respond_to?(:update)
        frames += 1
      end
      HOST_CANCEL.call(serial) if HOST_CANCEL
      nil
    ensure
      @waiting = prev_waiting
    end
  end

                                                                            
                                                          
  def self.translate_unit(text, entry_kind = ENTRY_DIALOGUE, explicit_speaker = nil)
    return [text, explicit_speaker] unless text.is_a?(String) && !text.empty?
    return [text, explicit_speaker] if @waiting

    prefix_open, tag_speaker, prefix_close, body = extract_speaker_tag(text)
    speaker = explicit_speaker || tag_speaker
    source = tag_speaker ? body : text

    refresh_status!(true)
    unless @live_enabled
      record_recent(speaker, source)
      return [text, speaker]
    end

    expected_gen = @generation
    cached_body = HOST_LOOKUP ? HOST_LOOKUP.call(source) : nil
    cached_speaker = (speaker && !speaker.empty? && HOST_LOOKUP) ? HOST_LOOKUP.call(speaker) : nil
    need_speaker = speaker && !speaker.empty? && !cached_speaker.is_a?(String)

    translated_body = cached_body.is_a?(String) ? cached_body : nil
    translated_speaker = cached_speaker.is_a?(String) ? cached_speaker : nil

    if translated_body.nil? || need_speaker
      if HOST_REQUEST_UNIT
        next_texts, next_speakers = predict_upcoming(4)
                                                                                
                                                                    
        serial = HOST_REQUEST_UNIT.call(source, speaker, entry_kind, RULE_DEFAULT, next_texts, next_speakers)
        answer = await_answer(serial, expected_gen)
        if answer.is_a?(Hash)
          t = answer['text']
          translated_body = t if t.is_a?(String) && !t.empty?
          sp = answer['speaker']
          translated_speaker = sp if sp.is_a?(String) && !sp.empty?
        end
      end
    end

    refresh_status!(true)
                                                                                  
                                                                               
    record_recent(speaker, source)
    if @live_enabled && @display_translated && translated_body.is_a?(String) && !translated_body.empty?
      final_speaker = translated_speaker || speaker
      final_text = if prefix_open && prefix_close && final_speaker
                     prefix_open + final_speaker + prefix_close + translated_body
                   else
                     translated_body
                   end
      remember_produced(final_text)
      remember_produced(translated_body)
      remember_produced(final_speaker) if final_speaker
      return [final_text, final_speaker]
    end

    [text, speaker]
  rescue StandardError
    [text, explicit_speaker]
  end

                                                                          
  def self.translate_options(options)
    return options unless options.is_a?(Array) && !options.empty?
    return options if @waiting

    refresh_status!(true)
    return options unless @live_enabled

    expected_gen = @generation
    cached = []
    all_hit = true
    options.each do |opt|
      if opt.is_a?(String) && !opt.empty?
        hit = HOST_LOOKUP ? HOST_LOOKUP.call(opt) : nil
        if hit.is_a?(String) && !hit.empty?
          cached << hit
        else
          cached << nil
          all_hit = false
        end
      else
        cached << opt
      end
    end

    translated = nil
    if all_hit
      translated = cached
    elsif HOST_REQUEST_OPTIONS
      serial = HOST_REQUEST_OPTIONS.call(options, RULE_DEFAULT)
      answer = await_answer(serial, expected_gen)
      if answer.is_a?(Hash) && answer['options'].is_a?(Array) && answer['options'].length == options.length
        translated = answer['options']
      end
    end

    refresh_status!(true)
    if @live_enabled && @display_translated && translated.is_a?(Array)
      out = []
      options.each_with_index do |orig, i|
        item = translated[i]
        if item.is_a?(String) && !item.empty?
          remember_produced(item)
          out << item
        else
          out << orig
        end
      end
      return out
    end
    options
  rescue StandardError
    options
  end

                                                
                                                     
  def self.translate_ui(text)
    return [text, false] unless active?
    return [text, false] if @waiting || @in_ui_draw
    return [text, false] unless translatable_ui_text?(text)
    hit = HOST_LOOKUP ? HOST_LOOKUP.call(text) : nil
    if hit.is_a?(String) && !hit.empty?
      remember_produced(hit)
      return [hit, false]
    elsif hit == false
      return [text, false]                                     
    end
    HOST_QUEUE_UI.call(text, RULE_DEFAULT) if HOST_QUEUE_UI
    [text, true]
  rescue StandardError
    [text, false]
  end

                                                                            
                                                                          
                                                                            
  def self.translate_speaker(text)
    return text unless active?
    return text if @waiting
    return text unless translatable_ui_text?(text)
    expected_gen = @generation
    hit = HOST_LOOKUP ? HOST_LOOKUP.call(text) : nil
    translated = hit.is_a?(String) && !hit.empty? ? hit : nil
    if translated.nil? && hit != false && HOST_REQUEST_UNIT
      serial = HOST_REQUEST_UNIT.call(text, nil, ENTRY_SPEAKER, RULE_SPEAKER, [], [])
      answer = await_answer(serial, expected_gen)
      if answer.is_a?(Hash)
        t = answer['text']
        translated = t if t.is_a?(String) && !t.empty?
      end
    end
    refresh_status!(true)
    if @live_enabled && @display_translated && translated.is_a?(String) && !translated.empty?
      remember_produced(translated)
      return translated
    end
    text
  rescue StandardError
    text
  end

                                                                             
                             
                                                                             

  EXCLUDED_UI_WINDOW_NAMES = {
    'Window_Message' => true,
    'Window_ChoiceList' => true,
    'Window_ScrollText' => true,
    'Window_NumberInput' => true,
    'Window_InputNumber' => true,
    'Window_NameEdit' => true,
    'Window_NameInput' => true,
    'Window_AdvancedTextPokemon' => true,
    'Window_AdvancedCommandPokemon' => true,
  }

  def self.namebox_window?(win)
    klass = win.class
    while klass && klass != Object
      name = klass.name.to_s
      return true if name.index('NameBox') || name.index('MessageName') || name.index('NameWindow') || name.index('NamePop')
      klass = klass.superclass
    end
    false
  rescue StandardError
    false
  end

  def self.excluded_ui_window?(win)
    return false if namebox_window?(win)
    klass = win.class
    while klass && klass != Object
      name = klass.name.to_s
      return true if EXCLUDED_UI_WINDOW_NAMES[name]
      return true if name.index('Message') || name.index('ChoiceList')
      klass = klass.superclass
    end
    false
  rescue StandardError
    true
  end

  def self.defined_object_method?(name)
    Object.method_defined?(name) || Object.private_method_defined?(name)
  end

  def self.install_essentials
    if defined_object_method?(:pbMessageDisplay) && !defined_object_method?(:zs_live_pbMessageDisplay)
      Object.class_eval do
        alias_method :zs_live_pbMessageDisplay, :pbMessageDisplay
        def pbMessageDisplay(msgwindow, message, *rest, &block)
          if message.is_a?(String) && !message.empty? && !ZSLiveTranslation.waiting? && !ZSLiveTranslation.produced?(message)
            translated, _ = ZSLiveTranslation.translate_unit(message, ZSLiveTranslation::ENTRY_DIALOGUE)
            message = translated if translated.is_a?(String)
          end
          zs_live_pbMessageDisplay(msgwindow, message, *rest, &block)
        end
      end
    end

    if defined_object_method?(:pbShowCommands) && !defined_object_method?(:zs_live_pbShowCommands)
      Object.class_eval do
        alias_method :zs_live_pbShowCommands, :pbShowCommands
        def pbShowCommands(msgwindow, commands = nil, *rest, &block)
          if commands.is_a?(Array) && !commands.empty? && !ZSLiveTranslation.waiting?
            commands = ZSLiveTranslation.translate_options(commands)
          end
          zs_live_pbShowCommands(msgwindow, commands, *rest, &block)
        end
      end
    end

    if defined_object_method?(:pbShowCommandsWithHelp) && !defined_object_method?(:zs_live_pbShowCommandsWithHelp)
      Object.class_eval do
        alias_method :zs_live_pbShowCommandsWithHelp, :pbShowCommandsWithHelp
        def pbShowCommandsWithHelp(msgwindow, commands, help, *rest, &block)
          if !ZSLiveTranslation.waiting?
            commands = ZSLiveTranslation.translate_options(commands) if commands.is_a?(Array) && !commands.empty?
            help = ZSLiveTranslation.translate_options(help) if help.is_a?(Array) && !help.empty?
          end
          zs_live_pbShowCommandsWithHelp(msgwindow, commands, help, *rest, &block)
        end
      end
    end

                                                                                                
                                                               
    class << Kernel
      if method_defined?(:pbMessageDisplay) && !method_defined?(:zs_live_kernel_pbMessageDisplay)
        alias_method :zs_live_kernel_pbMessageDisplay, :pbMessageDisplay
        def pbMessageDisplay(msgwindow, message, *rest, &block)
          if message.is_a?(String) && !message.empty? && !ZSLiveTranslation.waiting? && !ZSLiveTranslation.produced?(message)
            translated, _ = ZSLiveTranslation.translate_unit(message, ZSLiveTranslation::ENTRY_DIALOGUE)
            message = translated if translated.is_a?(String)
          end
          zs_live_kernel_pbMessageDisplay(msgwindow, message, *rest, &block)
        end
      end
      if method_defined?(:pbShowCommands) && !method_defined?(:zs_live_kernel_pbShowCommands)
        alias_method :zs_live_kernel_pbShowCommands, :pbShowCommands
        def pbShowCommands(msgwindow, commands = nil, *rest, &block)
          if commands.is_a?(Array) && !commands.empty? && !ZSLiveTranslation.waiting?
            commands = ZSLiveTranslation.translate_options(commands)
          end
          zs_live_kernel_pbShowCommands(msgwindow, commands, *rest, &block)
        end
      end
      if method_defined?(:pbShowCommandsWithHelp) && !method_defined?(:zs_live_kernel_pbShowCommandsWithHelp)
        alias_method :zs_live_kernel_pbShowCommandsWithHelp, :pbShowCommandsWithHelp
        def pbShowCommandsWithHelp(msgwindow, commands, help, *rest, &block)
          if !ZSLiveTranslation.waiting?
            commands = ZSLiveTranslation.translate_options(commands) if commands.is_a?(Array) && !commands.empty?
            help = ZSLiveTranslation.translate_options(help) if help.is_a?(Array) && !help.empty?
          end
          zs_live_kernel_pbShowCommandsWithHelp(msgwindow, commands, help, *rest, &block)
        end
      end
    end

                                                                                      
                                                                                          
                                                                                            
                                                                          
    [
      (defined?(Window_CommandPokemon_Base) ? Window_CommandPokemon_Base : nil),
      (defined?(Window_CommandPokemon) ? Window_CommandPokemon : nil),
      (defined?(Window_AdvancedCommandPokemon) ? Window_AdvancedCommandPokemon : nil),
    ].compact.each do |klass|
      own_methods = klass.instance_methods(false).map { |m| m.to_s }
      if own_methods.include?('drawItem') && !own_methods.include?('zs_live_drawItem')
        klass.class_eval do
          alias_method :zs_live_drawItem, :drawItem
          def drawItem(index, count, rect, *rest)
            if !ZSLiveTranslation.waiting? && @commands.is_a?(Array) && @commands[index].is_a?(String)
              @zs_ui_display_key = ZSLiveTranslation.display_key
              if ZSLiveTranslation.active?
                orig = @commands[index]
                rev_before = ZSLiveTranslation.cache_revision
                translated, queued = ZSLiveTranslation.translate_ui(orig)
                if queued
                  @zs_ui_pending_rev = rev_before
                elsif !translated.equal?(orig)
                  @commands[index] = translated
                  begin
                    return zs_live_drawItem(index, count, rect, *rest)
                  ensure
                    @commands[index] = orig
                  end
                end
              end
            end
            zs_live_drawItem(index, count, rect, *rest)
          end
        end
      end
      if klass.method_defined?(:update) && !klass.method_defined?(:zs_live_ess_update)
        klass.class_eval do
          alias_method :zs_live_ess_update, :update
          def update(*args, &block)
            if !ZSLiveTranslation.waiting? && !@zs_ui_refreshing
              need_refresh = false
              if @zs_ui_pending_rev && ZSLiveTranslation.cache_revision != @zs_ui_pending_rev
                @zs_ui_pending_rev = nil
                need_refresh = true
              end
                                                                                    
                                                                                
                                             
              if @commands.is_a?(Array) && !@commands.empty? && ZSLiveTranslation.display_key != @zs_ui_display_key
                @zs_ui_display_key = ZSLiveTranslation.display_key
                @zs_ui_pending_rev = nil
                need_refresh = true if ZSLiveTranslation.active? || !@zs_ui_was_translated.nil?
                @zs_ui_was_translated = true if ZSLiveTranslation.active?
              end
              if need_refresh && respond_to?(:refresh) && (!respond_to?(:disposed?) || !disposed?)
                @zs_ui_refreshing = true
                begin
                  refresh
                rescue StandardError
                  nil
                ensure
                  @zs_ui_refreshing = false
                end
              end
            end
            zs_live_ess_update(*args, &block)
          end
        end
      end
    end
  rescue StandardError, ScriptError => error
    warn "ZRGSS live translation: Essentials hooks not installed (#{error.class}: #{error.message})"
  end

  def self.install_ui_hooks
    if defined?(Window_Base) && !Window_Base.method_defined?(:zs_live_draw_text)
      if Window_Base.method_defined?(:draw_text)
        Window_Base.class_eval do
          alias_method :zs_live_draw_text, :draw_text
          def draw_text(*args)
            if !ZSLiveTranslation.waiting? && !ZSLiveTranslation.excluded_ui_window?(self)
              str_idx = (args[0].is_a?(Rect)) ? 1 : (args.length >= 5 ? 4 : -1)
              if str_idx >= 0 && args[str_idx].is_a?(String)
                @zs_ui_display_key = ZSLiveTranslation.display_key
                if ZSLiveTranslation.active?
                  if ZSLiveTranslation.namebox_window?(self)
                    translated = ZSLiveTranslation.translate_speaker(args[str_idx])
                    queued = false
                  else
                    rev_before = ZSLiveTranslation.cache_revision
                    translated, queued = ZSLiveTranslation.translate_ui(args[str_idx])
                  end
                  if queued
                    @zs_ui_pending_rev = rev_before
                  elsif !translated.equal?(args[str_idx])
                    args = args.dup
                    args[str_idx] = translated
                                                                                               
                    if ZSLiveTranslation.rtl? && ZSLiveTranslation.has_rtl?(translated)
                      align_idx = str_idx + 1
                      if args.length <= align_idx || args[align_idx].nil? || args[align_idx] == 0
                        args[align_idx] = 2
                      end
                    end
                  end
                end
              end
            end
            zs_live_draw_text(*args)
          end
        end
      end

      if Window_Base.method_defined?(:draw_text_ex) && !Window_Base.method_defined?(:zs_live_draw_text_ex)
        Window_Base.class_eval do
          alias_method :zs_live_draw_text_ex, :draw_text_ex
          def draw_text_ex(x, y, text)
            if text.is_a?(String) && !ZSLiveTranslation.waiting? && !ZSLiveTranslation.excluded_ui_window?(self)
              @zs_ui_display_key = ZSLiveTranslation.display_key
              if ZSLiveTranslation.active?
                if ZSLiveTranslation.namebox_window?(self)
                  translated = ZSLiveTranslation.translate_speaker(text)
                  queued = false
                else
                  rev_before = ZSLiveTranslation.cache_revision
                  translated, queued = ZSLiveTranslation.translate_ui(text)
                end
                if queued
                  @zs_ui_pending_rev = rev_before
                else
                  text = translated
                end
              end
            end
            zs_live_draw_text_ex(x, y, text)
          end
        end
      end

      if Window_Base.method_defined?(:update) && !Window_Base.method_defined?(:zs_live_window_update)
        Window_Base.class_eval do
          alias_method :zs_live_window_update, :update
          def update(*args, &block)
            if !ZSLiveTranslation.waiting? && !@zs_ui_refreshing
              need_refresh = false
              if @zs_ui_pending_rev && ZSLiveTranslation.cache_revision != @zs_ui_pending_rev
                @zs_ui_pending_rev = nil
                need_refresh = true
              end
              if @zs_ui_display_key && ZSLiveTranslation.display_key != @zs_ui_display_key
                @zs_ui_display_key = ZSLiveTranslation.display_key
                @zs_ui_pending_rev = nil
                need_refresh = true
              end
              if need_refresh && respond_to?(:refresh) && (!respond_to?(:disposed?) || !disposed?)
                @zs_ui_refreshing = true
                begin
                  refresh
                rescue StandardError
                  nil
                ensure
                  @zs_ui_refreshing = false
                end
              end
            end
            zs_live_window_update(*args, &block)
          end
        end
      end
    end

    if defined?(Window_Help) && Window_Help.method_defined?(:set_text) && !Window_Help.method_defined?(:zs_live_set_text)
      Window_Help.class_eval do
        alias_method :zs_live_set_text, :set_text
        def set_text(text, *rest)
          if text.is_a?(String) && !ZSLiveTranslation.waiting? && ZSLiveTranslation.active?
            rev_before = ZSLiveTranslation.cache_revision
            translated, queued = ZSLiveTranslation.translate_ui(text)
            if queued
              @zs_ui_pending_rev = rev_before
              @zs_help_original = text
            else
              text = translated
            end
          end
          zs_live_set_text(text, *rest)
        end
      end
    end

    if defined?(Window_BattleLog) && Window_BattleLog.method_defined?(:add_text) && !Window_BattleLog.method_defined?(:zs_live_add_text)
      Window_BattleLog.class_eval do
        alias_method :zs_live_add_text, :add_text
        def add_text(text)
          if text.is_a?(String) && !ZSLiveTranslation.waiting? && ZSLiveTranslation.active?
            translated, _ = ZSLiveTranslation.translate_ui(text)
            text = translated
          end
          zs_live_add_text(text)
        end
      end
    end

                                                                               
                                                                                 
                                                                                       
    if defined?(Window_NameBox) && Window_NameBox.method_defined?(:start) && !Window_NameBox.method_defined?(:zs_live_namebox_start)
      Window_NameBox.class_eval do
        alias_method :zs_live_namebox_start, :start
        def start(text, *rest)
          if text.is_a?(String) && !ZSLiveTranslation.waiting? && ZSLiveTranslation.active?
            text = ZSLiveTranslation.translate_speaker(text)
          end
          zs_live_namebox_start(text, *rest)
        end
      end
    end
  rescue StandardError, ScriptError => error
    warn "ZRGSS live translation: UI hooks not installed (#{error.class}: #{error.message})"
  end

  def self.install(force = false)
    return if @installed
    return unless available?
    unless force
      scene = defined?(SceneManager) && SceneManager.respond_to?(:scene) ? SceneManager.scene : $scene
      return if scene.nil? && !defined?(Window_AdvancedTextPokemon)
    end
    return unless defined?(Window_Base) || defined?(Window_Message) || defined?(Window_AdvancedTextPokemon)
    @installed = true

    install_essentials
    install_ui_hooks

                                        
    if defined?(Window_ChoiceList) && Window_ChoiceList.method_defined?(:start) && !Window_ChoiceList.method_defined?(:zs_live_choice_start)
      Window_ChoiceList.class_eval do
        alias_method :zs_live_choice_start, :start
        def start
          if defined?($game_message) && $game_message && $game_message.respond_to?(:choices)
            choices = $game_message.choices
            if choices.is_a?(Array) && !choices.empty? && !ZSLiveTranslation.waiting?
              translated = ZSLiveTranslation.translate_options(choices)
              choices.replace(translated) if translated.is_a?(Array) && !translated.equal?(choices)
            end
          end
          zs_live_choice_start
        end
      end
    end

                                               
    if defined?(Window_ScrollText) && Window_ScrollText.method_defined?(:start_message) && !Window_ScrollText.method_defined?(:zs_live_scroll_start)
      Window_ScrollText.class_eval do
        alias_method :zs_live_scroll_start, :start_message
        def start_message
          if defined?($game_message) && $game_message && $game_message.respond_to?(:texts) && !ZSLiveTranslation.waiting?
            texts = $game_message.texts
            if texts.is_a?(Array) && !texts.empty?
              joined = texts.join("\n")
              translated, _ = ZSLiveTranslation.translate_unit(joined, ZSLiveTranslation::ENTRY_SCROLL)
              texts.replace(translated.split("\n", -1)) if translated.is_a?(String) && !translated.equal?(joined)
            end
          end
          zs_live_scroll_start
        end
      end
    end

    return unless defined?(Window_Message)
    return if Window_Message.method_defined?(:zs_live_process_all_text) ||
              Window_Message.method_defined?(:zs_live_start_message) ||
              Window_Message.method_defined?(:zs_live_refresh)

    ace = Window_Message.method_defined?(:process_character) && Window_Message.method_defined?(:process_new_line)
    if ace && (Window_Message.method_defined?(:process_all_text) || Window_Message.method_defined?(:start_message))
                                                                                           
                                                                                     
      translate_ace_message = proc do
        if defined?($game_message) && $game_message && $game_message.respond_to?(:texts) && !ZSLiveTranslation.waiting?
          texts = $game_message.texts
          if texts.is_a?(Array) && !texts.empty?
            joined = texts.join("\n")
            unless ZSLiveTranslation.produced?(joined)
              explicit_speaker = ($game_message.respond_to?(:speaker_name) ? $game_message.speaker_name : nil)
              translated, translated_speaker = ZSLiveTranslation.translate_unit(joined, ZSLiveTranslation::ENTRY_DIALOGUE, explicit_speaker)
              if translated.is_a?(String) && !translated.equal?(joined)
                texts.replace(translated.split("\n", -1))
                ZSLiveTranslation.remember_produced(translated)
              end
              if translated_speaker.is_a?(String) && !translated_speaker.empty? &&
                 $game_message.respond_to?(:speaker_name=) && explicit_speaker && !explicit_speaker.empty?
                $game_message.speaker_name = translated_speaker
              end
            end
          end
        end
      end
      if Window_Message.method_defined?(:process_all_text)
        Window_Message.class_eval do
          alias_method :zs_live_process_all_text, :process_all_text
          define_method(:process_all_text) do |*args|
            translate_ace_message.call
            zs_live_process_all_text(*args)
          end
        end
      end
      if Window_Message.method_defined?(:start_message)
        Window_Message.class_eval do
          alias_method :zs_live_start_message, :start_message
          define_method(:start_message) do |*args|
            translate_ace_message.call
            zs_live_start_message(*args)
          end
        end
      end
    elsif Window_Message.method_defined?(:start_message) && Window_Message.method_defined?(:update_message)
                                                                                                     
      Window_Message.class_eval do
        alias_method :zs_live_start_message, :start_message
        def start_message
          if defined?($game_message) && $game_message && $game_message.respond_to?(:texts) && !ZSLiveTranslation.waiting?
            texts = $game_message.texts
            if texts.is_a?(Array) && !texts.empty?
              cmax = $game_message.respond_to?(:choice_max) ? $game_message.choice_max.to_i : 0
              cstart = $game_message.respond_to?(:choice_start) ? $game_message.choice_start.to_i : texts.length
              if cmax > 0 && cstart >= 0 && cstart <= texts.length
                msg_lines = texts[0, cstart]
                choice_lines = texts[cstart, cmax] || []
                tail = texts[cstart + choice_lines.length..-1] || []
                new_msg_lines = msg_lines
                unless msg_lines.empty?
                  joined = msg_lines.join("\n")
                  translated, _ = ZSLiveTranslation.translate_unit(joined, ZSLiveTranslation::ENTRY_DIALOGUE)
                  new_msg_lines = translated.split("\n", -1) if translated.is_a?(String) && !translated.equal?(joined)
                end
                new_choices = choice_lines.empty? ? choice_lines : ZSLiveTranslation.translate_options(choice_lines)
                texts.replace(new_msg_lines + new_choices + tail)
                $game_message.choice_start = new_msg_lines.length if $game_message.respond_to?(:choice_start=)
              else
                joined = texts.join("\n")
                translated, _ = ZSLiveTranslation.translate_unit(joined, ZSLiveTranslation::ENTRY_DIALOGUE)
                texts.replace(translated.split("\n", -1)) if translated.is_a?(String) && !translated.equal?(joined)
              end
            end
          end
          zs_live_start_message
        end
      end
    elsif Window_Message.method_defined?(:refresh) && ($rgss_version == 1 || (defined?($game_temp) && $game_temp.respond_to?(:message_text)))
                                                                                                         
                                                                                                  
                                                                                                                
      Window_Message.class_eval do
        alias_method :zs_live_refresh, :refresh
        def refresh(*args, &block)
          if defined?($game_temp) && $game_temp && $game_temp.respond_to?(:message_text) && !ZSLiveTranslation.waiting?
            text = $game_temp.message_text
            if text.is_a?(String) && !text.empty?
              cmax = $game_temp.respond_to?(:choice_max) ? $game_temp.choice_max.to_i : 0
              cstart = $game_temp.respond_to?(:choice_start) ? $game_temp.choice_start.to_i : 0
              if cmax > 0
                all_lines = text.split("\n", -1)
                msg_lines = cstart > 0 ? all_lines[0, cstart] : []
                choice_lines = all_lines[cstart, cmax] || []
                tail = all_lines[cstart + choice_lines.length..-1] || []
                new_msg_lines = msg_lines
                unless msg_lines.empty?
                  joined = msg_lines.join("\n")
                  translated, _ = ZSLiveTranslation.translate_unit(joined, ZSLiveTranslation::ENTRY_DIALOGUE)
                  new_msg_lines = translated.split("\n", -1) if translated.is_a?(String) && !translated.equal?(joined)
                end
                new_choices = choice_lines.empty? ? choice_lines : ZSLiveTranslation.translate_options(choice_lines)
                $game_temp.message_text = (new_msg_lines + new_choices + tail).join("\n")
                $game_temp.choice_start = new_msg_lines.length if $game_temp.respond_to?(:choice_start=)
              else
                translated, _ = ZSLiveTranslation.translate_unit(text, ZSLiveTranslation::ENTRY_DIALOGUE)
                $game_temp.message_text = translated if translated.is_a?(String) && !translated.equal?(text)
              end
            end
          end
          zs_live_refresh(*args, &block)
        end
      end
    end
  rescue StandardError, ScriptError => error
    warn "ZRGSS live translation: hooks not installed (#{error.class}: #{error.message})"
  end
end
