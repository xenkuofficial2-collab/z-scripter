                                                                           
                                                                          
                                                                          
                                                                          
                                                                         
if CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false
  module ZRGSSInputDLL
    class << self
      def initialize_arrays(ids)
        raise ArgumentError, 'InputInitialize needs six Array object IDs' unless ids.size == 6
        arrays = ids.map do |id|
          begin
            value = id.is_a?(Integer) ? ObjectSpace._id2ref(id) : nil
          rescue RangeError
            value = nil
          end
          raise ArgumentError, 'InputInitialize requires live mutable Arrays' unless value.is_a?(Array) && !value.frozen?
          value
        end
        raise ArgumentError, 'InputInitialize Array sizes do not match the DLL protocol' unless
          arrays[0, 5].all? { |value| value.size == 256 } && arrays[5].size == 2
        @arrays = arrays
        @counts = Array.new(256, 0)
        arrays[1, 4].each { |value| value.fill(false) }
        0
      end

      def update
        return 0 unless @arrays
        time, press, trigger, repeat, release, dirs = *@arrays
        256.times do |key|
          before = @counts[key]
                                                                          
                                                                             
          down = ZRGSS_Win32Compat::KeyState.async_key_state(key) != 0
          count = down ? before + 1 : 0
          @counts[key] = time[key] = count
          press[key] = count > 0
          trigger[key] = count == 1
          repeat[key] = count == 1 || (count >= 10 && count % 2 == 0)
          release[key] = !down && before > 0
        end
        down = [@counts[40], @counts[98]].max
        left = [@counts[37], @counts[100]].max
        right = [@counts[39], @counts[102]].max
        up = [@counts[38], @counts[104]].max
        dirs[0] = dirs[1] = 0
        unless (down > 0 && up > 0) || (left > 0 && right > 0)
          choices = [[2, down], [4, left], [6, right], [8, up]].select { |pair| pair[1] > 0 }
          chosen = choices.min { |first, second| first[1] <=> second[1] }
          dirs[0] = dirs[1] = chosen[0] if chosen
          [[9, 105, up, right], [7, 103, up, left], [3, 99, down, right], [1, 97, down, left]].each do |direction, keypad, vertical, horizontal|
            if @counts[keypad] > 0 || (vertical > 0 && horizontal > 0)
              dirs[1] = direction
              break
            end
          end
        end
        0
      end
    end
  end
  module ZRGSSInputDLL
    class InputInitialize
      def call(args); ZRGSSInputDLL.initialize_arrays(args); end
    end
    class InputUpdate
      def call(args)
        raise ArgumentError, 'InputUpdate takes no arguments' unless args.empty?
        ZRGSSInputDLL.update
      end
    end
  end
end
