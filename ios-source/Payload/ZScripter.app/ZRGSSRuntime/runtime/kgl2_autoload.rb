                                                                         
                                                                          
                                                                           
                                                                        
module ZRGSS_Win32Compat
  module KGL2Autoload
    FUNCTIONS = %w[KglVersion KglLoad KglBlank KglClear KglInvert KglClone
      KglBindFramebuffer KglBindShadowbuffer KglUnbindFramebuffer
      KglUnbindShadowbuffer KglClearFramebuffer KglCompressAlpha
      KglLightBlending KglLightShader KglSoftShadows KglShadowShaderH
      KglShadowShaderV KglShadowShaderW].freeze

                                                                            
                                                        
    class Invocation
      def initialize(operation)
        @operation = operation
      end

      def call(args)
        @operation.call(*args)
      end
    end

    class << self
      def configure(runtime_root, enabled)
        path = File.join(runtime_root, 'kgl2_impl.rb')
        if @configured
          raise LoadError, 'KGL2 autoload configuration changed' unless @path == path && @enabled == enabled
          return
        end
        @path = path.freeze
        @enabled = enabled
        if enabled
          require 'thread' unless defined?(::Mutex)
          @lock = ::Mutex.new
        end
        @configured = true
      end

      def library?(dll)
        dll.is_a?(String) && (dll == 'KGL2.klib' ||
          dll.end_with?('/KGL2.klib') || dll.end_with?('\\KGL2.klib'))
      end

                                                                            
                                                                  
      def load_failure?(error)
        @failure && @failure.equal?(error)
      end

      def implementation(dll, func)
        return nil unless @enabled && library?(dll)
                                                                           
                                                                           
        raise LoadError, 'recursive KGL2 implementation load' if @loading_thread.equal?(Thread.current)
        @lock.synchronize do
          raise @failure if @failure
          if @state.nil?
            if Object.const_defined?(:KGL2_Impl) ||
                Win32API.method_defined?(:kgl2_native_call) ||
                Win32API.private_method_defined?(:kgl2_native_call) ||
                Win32API.method_defined?(:kgl2_native_initialize) ||
                Win32API.private_method_defined?(:kgl2_native_initialize)
              @state = :explicit
            else
              begin
                @loading_thread = Thread.current
                require @path
                @provider = KGL2_Impl
                @state = :automatic
              rescue Exception => error
                                                                           
                                                                  
                @failure = error
                raise
              ensure
                @loading_thread = nil
              end
            end
          end
          return nil if @state == :explicit
                                                                           
                                                                        
          func[0, 1] = (func[0] && func[0, 1]).upcase
          return nil unless FUNCTIONS.include?(func)
          Invocation.new(@provider.const_get(func).new)
        end
      end
    end
  end
end
