# -*- coding: utf-8 -*-
                                                                      
                                                                      
                                                             
 
                                  
                                                                          
                     
                                                                         
                                                                           
                                      
                                                                 
                                               
                                                                         
                                                                   
                                                                        
                                                                           
                                                                            
                                                                       

                                                                           
                                                                           
zrgss_inherit_flag = Module.instance_method(:const_defined?).arity != 1
zrgss_own_defined = lambda do |zrgss_scope, zrgss_constant|
  zrgss_inherit_flag ? zrgss_scope.const_defined?(zrgss_constant, false) : zrgss_scope.const_defined?(zrgss_constant)
end
zrgss_own_get = lambda do |zrgss_scope, zrgss_constant|
  zrgss_inherit_flag ? zrgss_scope.const_get(zrgss_constant, false) : zrgss_scope.const_get(zrgss_constant)
end
                                               
zrgss_define_singleton = lambda do |zrgss_receiver, zrgss_method, zrgss_body|
  (class << zrgss_receiver; self; end).send(:define_method, zrgss_method, &zrgss_body)
end

module ZRGSSHost
  @options = parse_json(configuration)
  def self.options; @options; end

                                                         
  def self.string(value)
    return value if value.is_a?(String)
    unless value.respond_to?(:to_str)
      raise TypeError, "no implicit conversion of #{value.class} into String"
    end
    converted = value.to_str
    return converted if converted.is_a?(String)
    raise TypeError, "can't convert #{value.class} to String (#{value.class}#to_str gives #{converted.class})"
  end

end

if [1, 2, 3].include?($rgss_version) && CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false
                                                                               
  { 'TRUE' => true, 'FALSE' => false, 'NIL' => nil }.each do |name, value|
    Object.const_set(name, value) unless Object.const_defined?(name)
  end
  class Hash
    alias_method :index, :key unless method_defined?(:index) || private_method_defined?(:index)
  end
end

if [1, 2].include?($rgss_version) && CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false
                                                                        
                                                              
  class NilClass
    unless method_defined?(:id) || private_method_defined?(:id)
      def id; 4; end
    end
  end
  class TrueClass
    unless method_defined?(:id) || private_method_defined?(:id)
      def id; 2; end
    end
  end
  class Object
    alias_method :id, :object_id unless method_defined?(:id) || private_method_defined?(:id)
    alias_method :type, :class unless method_defined?(:type) || private_method_defined?(:type)
  end

                                                                          
                                                                          
                                                                          
                                                                            
                      
  replaceable = lambda do |owner, selector, builtin_owner|
    if owner.method_defined?(selector)
      method = owner.instance_method(selector)
      method.owner == builtin_owner &&
        (!method.respond_to?(:source_location) || method.source_location.nil?)
    else
      !owner.private_method_defined?(selector)
    end
  end
  if replaceable.call(Numeric, :to_a, Kernel)
    class Numeric
      def to_a
        [self]
      end
    end
  end

                                                                        
                                                                           
                          
  unless String.method_defined?(:each_with_index) || String.private_method_defined?(:each_with_index)
    class String
      def each_with_index(&block)
        return each_line.each_with_index unless block_given?
        index = 0
        each_line do |line|
          yield(line, index)
          index += 1
        end
        self
      end
    end
  end

                                                                          
                                                                            
  array_selection = Array.instance_method(:[])
  [:indexes, :indices].each do |selector|
    next unless replaceable.call(Array, selector, Array)
    Array.send(:define_method, selector) do |*indices|
      selection = array_selection.bind(self)
      indices.map { |index| selection.call(index) }
    end
  end
end

if $rgss_version == 1 && CFG.to_hash['legacyWindowBaseSuperclass'] == true &&
   !zrgss_own_defined.call(Object, :Window_Base) && defined?(Window) && Window.is_a?(Class)
  Object.const_set(:Window_Base, Class.new(Window))
end

if $rgss_version == 1 && CFG.to_hash['legacySDKSceneSuperclasses'] == true
  sdk = if zrgss_own_defined.call(Object, :SDK)
          zrgss_own_get.call(Object, :SDK)
        else
          Object.const_set(:SDK, Module.new)
        end
  if sdk.is_a?(Module)
    base = if zrgss_own_defined.call(sdk, :Scene_Base)
             zrgss_own_get.call(sdk, :Scene_Base)
           else
             sdk.const_set(:Scene_Base, Class.new)
           end
    if base.is_a?(Class)
      %w[Scene_Title Scene_Map Scene_Menu Scene_Item Scene_Skill Scene_Equip
         Scene_Status Scene_File Scene_End Scene_Battle Scene_Shop Scene_Name
         Scene_Gameover Scene_Debug].each do |scene|
        Object.const_set(scene, Class.new(base)) unless zrgss_own_defined.call(Object, scene)
      end
      if zrgss_own_get.call(Object, :Scene_File).is_a?(Class)
        %w[Scene_Save Scene_Load].each do |scene|
          Object.const_set(scene, Class.new(zrgss_own_get.call(Object, :Scene_File))) unless zrgss_own_defined.call(Object, scene)
        end
      end
    end
  end
end

if $rgss_version == 2 && CFG.to_hash['legacyCenteredWindowSuperclass'] == true &&
   defined?(Window) && Window.is_a?(Class)
  Object.const_set(:Window_Base, Class.new(Window)) unless zrgss_own_defined.call(Object, :Window_Base)
  window_base = zrgss_own_get.call(Object, :Window_Base)
  if window_base.is_a?(Class) && window_base <= Window
    Object.const_set(:Window_Selectable, Class.new(window_base)) unless zrgss_own_defined.call(Object, :Window_Selectable)
    selectable = zrgss_own_get.call(Object, :Window_Selectable)
    if selectable.is_a?(Class) && selectable <= window_base && !zrgss_own_defined.call(Object, :Window_Command_Centered)
      Object.const_set(:Window_Command_Centered, Class.new(selectable))
    end
  end
end

                                                                      
if [1, 2].include?($rgss_version) && CFG.to_hash['legacyStringInstanceVariables'] == true
  probe = Object.new
  probe.instance_variable_set(:@zrgss_probe, true)
  unless probe.instance_variables.first.is_a?(String)
    native_instance_variables = Object.instance_method(:instance_variables)
    Object.send(:define_method, :instance_variables) do ||
      native_instance_variables.bind(self).call.map { |variable| variable.to_s }
    end
  end
end

                                                                           
                                                                               
                                                                              
                                                                                
if CFG.to_hash['legacyVirtualDirectoryEntries'] == true && ZRGSSHost.respond_to?(:virtual_directory_entries)
  native_entries = Dir.method(:entries)
  virtual_entries = ZRGSSHost.method(:virtual_directory_entries)
  parse_entries = ZRGSSHost.method(:parse_json)
  zrgss_define_singleton.call(Dir, :entries, lambda do |path, *rest|
    begin
      native_entries.call(path, *rest)
    rescue Errno::ENOENT => original_error
                                                                     
      name = path.respond_to?(:to_path) ? path.to_path : path
      name = name.to_str unless name.is_a?(String)
      payload = virtual_entries.call(name)
      raise original_error if payload.nil?
      names = parse_entries.call(payload)
      children = ['.', '..'] + names
      if defined?(::Encoding)
        options = rest.last.is_a?(Hash) ? rest.last : {}
        encoding = options[:encoding] || Encoding.find('filesystem')
        encoding = Encoding.find(encoding) unless encoding.is_a?(Encoding)
                                                                              
                                                                              
        raise original_error unless [Encoding::UTF_8, Encoding::ASCII_8BIT].include?(encoding)
        children.map { |child| child.dup.force_encoding(encoding) }
      else
        children.map { |child| child.dup }
      end
    end
  end)
end

if [1, 2].include?($rgss_version) && CFG.to_hash['legacyRGSSResetAlias'] == true &&
   !zrgss_own_defined.call(Object, :RGSSReset) && defined?(Reset) &&
   Reset.is_a?(Class) && Reset <= Exception
  Object.const_set(:RGSSReset, Reset)
end

module System
  VERSION = "2.4.2/826929e".freeze

end
                                                        
                                      
if CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false
  unless zrgss_own_defined.call(Object, :MKXP)
    module MKXP
      class << self
        def data_directory(*args)
          System.data_directory(*args)
        end

        def puts(*args)
          System.puts(*args)
        end

        def mouse_in_window(*args)
          Input.mouse_in_window(*args)
        end

        def rpg_version
          $rgss_version
        end

        def raw_key_states(*args)
          states = Input.raw_key_states(*args)
          class << states
            def getbyte(byte)
              self[byte] ? 1 : 0
            end

            def setbyte(byte, val)
              self[byte] = val != 0
            end
          end
          states
        end

        def method_missing(name, *args, &block)
          return super unless System.respond_to?(name)
          System.send(name, *args, &block)
        end

        def respond_to?(name, include_private = false)
          super || System.respond_to?(name)
        end
      end
    end
  end
  unless Object.method_defined?(:_mkxp_set_default_font_family) ||
         Object.private_method_defined?(:_mkxp_set_default_font_family)
    class Object
      private

      def _mkxp_set_default_font_family(family)
        if family.is_a?(String) && System.respond_to?(:default_font_family=)
          System.default_font_family = family
        end
        nil
      end
    end
  end
end
if CFG.to_hash['legacySystemMouseAlias'] == true &&
   !System.respond_to?(:mouse_in_window, true) && defined?(Input) &&
   Input.respond_to?(:mouse_in_window)
  native_mouse_in_window = Input.method(:mouse_in_window)
  zrgss_define_singleton.call(System, :mouse_in_window, lambda do |*args|
    native_mouse_in_window.call(*args)
  end)
end

                                                                         
                                                                           
                                                                              
if $rgss_version == 1 &&
   (CFG.to_hash['legacyPSDKInputAPI'] == true || CFG.to_hash['legacyPSDKInitializationAPI'] == true)
  lambda do ||
                                                                               
    native_update = Input.method(:update)
    keyboard = { :press => Input.method(:pressex?), :trigger => Input.method(:triggerex?) }
    controller = { :press => Input::Controller.method(:pressex?), :trigger => Input::Controller.method(:triggerex?) }
    controller_connected = Input::Controller.method(:connected?)
    controller_axes = Input::Controller.method(:axes_left)
    mouse_x, mouse_y, scroll = Input.method(:mouse_x), Input.method(:mouse_y), Input.method(:scroll_v)
    native_resize = Graphics.method(:resize_screen) if defined?(Graphics) && Graphics.respond_to?(:resize_screen)
    input_installed = false
    install_input = lambda do ||
      next true if input_installed
      manager = if zrgss_own_defined.call(Object, :InputManager)
                  zrgss_own_get.call(Object, :InputManager)
                else
                  Object.const_set(:InputManager, Module.new)
                end
      if manager.is_a?(Module)
                                                                               
                                                                                  
        config = Array.new(4) { Array.new(16, 0).freeze }.freeze
        joystick_enabled = true
        axes, previous_axes = [0.0, 0.0], [0.0, 0.0]
        repeat_counter = 0
        wheel_position = 0
                                         
        integer = lambda do |value|
          converted = if value.is_a?(Integer)
                        value
                      elsif value.respond_to?(:to_int)
                        value.to_int
                      end
          raise TypeError, "expected Integer input code" if converted.nil?
          raise TypeError, "can't convert #{value.class} to Integer" unless converted.is_a?(Integer)
          converted
        end
        slot = lambda { |value| integer.call(value) & 15 }
        axis_down = lambda do |key, values|
          case key
          when 12 then values[1] > 0.5
          when 13 then values[0] < -0.5
          when 14 then values[0] > 0.5
          when 15 then values[1] < -0.5
          else false
          end
        end
        query = lambda do |operation, key|
          from_keys = config.first(3).any? do |row|
            row[key] != 255 && keyboard.fetch(operation).call(row[key])
          end
          from_controller = false
          if joystick_enabled && controller_connected.call
                                                                            
                                                                                  
                                                                               
            from_controller = controller.fetch(operation).call(config[3][key])
            from_axis = axis_down.call(key, axes)
            from_axis &&= !axis_down.call(key, previous_axes) if operation == :trigger
            from_controller ||= from_axis
          end
          from_keys || from_controller
        end
        install = lambda do |mod, name, implementation|
          unless mod.respond_to?(name, true) || mod.method_defined?(name) || mod.private_method_defined?(name)
            mod.send(:define_method, name, &implementation)
            mod.send(:module_function, name)
          end
        end
        %w[A B X Y L R L2 R2 SELECT START L3 R3 DOWN LEFT RIGHT UP].each_with_index do |action, code|
          manager.const_set(action, code) unless zrgss_own_defined.call(manager, action)
        end
        [['Select', 8], ['Start', 9], ['Down', 12], ['Left', 13], ['Right', 14], ['Up', 15]].each do |action, code|
          manager.const_set(action, code) unless zrgss_own_defined.call(manager, action)
        end
        install.call(manager, :load_conf, lambda do |first, second, third, fourth|
          rows = [first, second, third, fourth]
          copies = rows.map do |row|
            raise TypeError, "expected Array input configuration" unless row.is_a?(Array)
            raise ArgumentError, "expected sixteen input slots" unless row.length == 16
            row.map do |value|
              code = integer.call(value)
              raise RangeError, "input code outside byte range" unless code.between?(0, 255)
              code
            end.freeze
          end
          copies[3] = copies[3].map { |code| code & 31 }.freeze
          config = copies.freeze
          self
        end)
        install.call(manager, :press?, lambda { |key,| query.call(:press, slot.call(key)) })
        install.call(manager, :trigger?, lambda { |key,| query.call(:trigger, slot.call(key)) })
        install.call(manager, :repeat?, lambda do |key,|
          key = slot.call(key)
          if repeat_counter.zero?
            query.call(:press, key)
          else
            triggered = query.call(:trigger, key)
            repeat_counter = 12 if triggered
            triggered
          end
        end)
        install.call(manager, :dir4, lambda do ||
          pair = [[12, 2], [13, 4], [14, 6], [15, 8]].find { |key, _| query.call(:press, key) }
          pair ? pair[1] : 0
        end)
        install.call(manager, :dir8, lambda do ||
          down, left, right, up = [12, 13, 14, 15].map { |key| query.call(:press, key) }
          if down
            left ? 1 : right ? 3 : 2
          elsif left
            4
          elsif right
            6
          else
            up ? 8 : 0
          end
        end)
        install.call(Input, :kpress?, lambda { |key,| keyboard[:press].call(integer.call(key) & 255) })
        install.call(Input, :ktrigger?, lambda { |key,| keyboard[:trigger].call(integer.call(key) & 255) })
        install.call(Input, :krepeat?, lambda do |key,|
          key = integer.call(key) & 255
          if repeat_counter.zero?
            keyboard[:press].call(key)
          else
            triggered = keyboard[:trigger].call(key)
            repeat_counter = 12 if triggered
            triggered
          end
        end)
        install.call(Input, :mx, lambda { || mouse_x.call })
        install.call(Input, :my, lambda { || mouse_y.call })
        install.call(Input, :m_wheel_pos, lambda { || wheel_position })
        install.call(Input, :m_wheel_pos=, lambda { |value,| wheel_position = integer.call(value) })
        install.call(Input, :update_joy=, lambda { |value,| joystick_enabled = value.equal?(true); value })
        install.call(Input, :update_joy?, lambda { || joystick_enabled })
                                                                               
                                                                                   
                                                                        
        Input.send(:define_method, :update) do |*args|
          result = native_update.call(*args)
          previous_axes = axes
          sampled = controller_axes.call
          axes = [sampled.fetch(0, 0.0), sampled.fetch(1, 0.0)]
          wheel_position += scroll.call * 120
          repeat_counter -= 1
          repeat_counter = 6 if repeat_counter < 0
          result
        end
        Input.send(:module_function, :update)
        input_installed = true
      end
      input_installed
    end
                                                                              
                                                                             
    install_input.call if CFG.to_hash['legacyPSDKInputAPI'] == true

    if CFG.to_hash['legacyPSDKInitializationAPI'] == true &&
       !Kernel.private_method_defined?(:init_psdk) && !Kernel.respond_to?(:init_psdk, true)
      Kernel.send(:define_method, :init_psdk) do ||
                                                                               
                                                                            
        raise NotImplementedError, 'PSDK initialization requires native Graphics.resize_screen' unless native_resize
        existing_set = Graphics.respond_to?(:set_zoom_factor, true)
        existing_get = Graphics.respond_to?(:get_zoom_factor, true)
        raise NotImplementedError, 'incomplete existing PSDK Graphics zoom API' if existing_set != existing_get
        raise NotImplementedError, 'PSDK initialization requires a supported InputManager module' unless install_input.call
        unless existing_set
          zoom = 1
          zrgss_define_singleton.call(Graphics, :set_zoom_factor, lambda do |value,|
                                                                               
                                                                               
            unless value.is_a?(Integer) && value.between?(-(1 << 30), (1 << 30) - 1)
              raise TypeError, 'expected PSDK Fixnum zoom factor'
            end
            zoom = value if value.between?(1, 16)
            value
          end)
          zrgss_define_singleton.call(Graphics, :get_zoom_factor, lambda { || zoom })
        end
                                                                         
                                                                           
        Kernel.send(:undef_method, :init_psdk)
        self
      end
      Kernel.send(:module_function, :init_psdk)
    end
  end.call
end
$MKXP = true
