                                                                         
                                                                   
                                                                      
                                                                          
                                                                      
                                                                            
                                                                          
                      
if $rgss_version == 1 && CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false
  lambda do
    patch_respond_to = lambda do |klass|
      next if klass.method_defined?(:zrgss_essentials_original_respond_to?) ||
              klass.private_method_defined?(:zrgss_essentials_original_respond_to?)
      klass.send(:alias_method, :zrgss_essentials_original_respond_to?, :respond_to?)
      klass.send(:define_method, :respond_to?) do |name, *rest|
        if rest.empty? &&
           (name == 'pbSetResizeFactor' || name == :pbSetResizeFactor) &&
           Object.const_defined?(:DEFAULTSCREENWIDTH) && Object.const_defined?(:DEFAULTSCREENHEIGHT) &&
           defined?(Graphics) && Graphics.respond_to?(:haveresizescreen) && Graphics.haveresizescreen
          return zrgss_essentials_original_respond_to?(name, true)
        end
        zrgss_essentials_original_respond_to?(name, *rest)
      end
    end
    patch_respond_to.call(class << Kernel; self; end)
    patch_respond_to.call(class << eval('self', TOPLEVEL_BINDING); self; end)
    patch_respond_to.call(NilClass)
  end.call
end

                                                                      
                                                                              
                                                                               
if CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false
  class Module
    def _steam_achievement_unlock(*args); nil; end
  end
end

                                                                           
                                                      
                                                                              
                                                                         
                                                                       
                                                                               
                                                                         
                                                                                
                                                                              
                                                                         
                                                                               
                                                                            
                                             
if $rgss_version == 3 &&
   CFG.to_hash.fetch('automaticCompatibilityScripts', true) != false &&
   System.platform !~ /windows/i &&
   (Kernel.respond_to?(:rgss_main) || Kernel.private_method_defined?(:rgss_main))
  module ZRGSS_RGSS3Compat
    REAL_DIR_MKDIR = Dir.method(:mkdir)

    def self.apply
      adapt_windows_language_launcher
      adapt_confined_save_folder
    end

    def self.adapt_windows_language_launcher
      return if @language_launcher_adapted
      return unless Object.const_defined?(:LanguageSelect) &&
                    Object.const_defined?(:Scene_LanguageSelect) &&
                    Object.const_defined?(:SceneManager)
      lang = Object.const_get(:LanguageSelect)
      scene_mgr = Object.const_get(:SceneManager)
      return unless lang.is_a?(Module) &&
                    lang.const_defined?(:OPTIONS) &&
                    lang.const_defined?(:FLAG) &&
                    lang.respond_to?(:exe_dir_cp) &&
                    lang.respond_to?(:own_folder) &&
                    lang.respond_to?(:run) &&
                    lang.respond_to?(:skip?) &&
                    scene_mgr.respond_to?(:lang_select_first_scene_class)
      singleton = class << lang; self; end
      singleton.send(:define_method, :exe_dir_cp) { Dir.pwd.tr('/', '\\').unpack('U*') }
      singleton.send(:define_method, :skip?) { true }
      @language_launcher_adapted = true
      System.puts('ZRGSS LanguageSelect Windows launcher bypassed on non-Windows host')
    end

    def self.adapt_confined_save_folder
      return if @save_folder_adapted
      return unless Object.const_defined?(:DataManager)
      dm = Object.const_get(:DataManager)
      return unless dm.is_a?(Module) && dm.respond_to?(:save_folder_name)
      folder = dm.save_folder_name
      return unless folder.is_a?(String)
      normalized = folder.tr('\\', '/')
      return unless normalized == '..' || normalized.start_with?('../')
      target = FileTest.directory?(normalized) ? normalized : File.dirname(normalized)
      writable = false
      begin
        probe = File.join(target, ".zrgss_save_probe_#{$$}_#{object_id}")
        File.open(probe, File::WRONLY | File::CREAT | File::EXCL) {}
        File.unlink(probe) rescue nil
        writable = true
      rescue SystemCallError, IOError
        writable = false
      end
      return if writable
      fallback = normalized.sub(/\A(?:\.\.\/)+/, '').sub(/\A\/+/, '')
      fallback = 'Save' if fallback.empty? || fallback.split('/').include?('..')
                                                                               
                                                                             
      begin
        cur = nil
        fallback.split('/').each do |part|
          next if part.empty?
          cur = cur ? File.join(cur, part) : part
          REAL_DIR_MKDIR.call(cur) unless FileTest.directory?(cur)
        end
      rescue SystemCallError, IOError
        nil
      end
      singleton = class << dm; self; end
      singleton.send(:define_method, :save_folder_name) { fallback }
      @save_folder_adapted = true
      System.puts("ZRGSS DataManager.save_folder_name routed from #{folder.inspect} to #{fallback.inspect}")
    end
  end

  module Kernel
    alias_method :zrgss_rgss3_compat_original_rgss_main, :rgss_main
    def rgss_main(*args, &block)
      ZRGSS_RGSS3Compat.apply
      zrgss_rgss3_compat_original_rgss_main(*args, &block)
    end
    module_function :rgss_main
  end
end

                                                                           
                                                                        
                                                                               
                                                                               
                                                                               
                                                                                
if RUBY_VERSION >= '2.5'
  module ZRGSSUDPResilience
    LOST_DATAGRAM = [Errno::EPIPE, Errno::EADDRNOTAVAIL, Errno::ENETDOWN,
                     Errno::ENETUNREACH, Errno::EHOSTUNREACH].freeze

    def self.install
      return if @installed || !defined?(::UDPSocket)
      @installed = true
      ::UDPSocket.prepend(self)
    end

    def initialize(*args)
      @zrgss_udp_new = args
      super
    end

    def connect(*args)
      @zrgss_udp_peer = args
      super
    end

    def bind(*args)
      @zrgss_udp_local = args
      super
    end

    def send(data, *args)
      super
    rescue *LOST_DATAGRAM
      zrgss_udp_renew
      data.to_s.bytesize
    end

    private

    def zrgss_udp_renew
      fresh = ::UDPSocket.new(*@zrgss_udp_new)
      reopen(fresh)
      fresh.close
      bind(*@zrgss_udp_local) if @zrgss_udp_local
      connect(*@zrgss_udp_peer) if @zrgss_udp_peer
    rescue SystemCallError, IOError
                                                  
    end
  end

  module Kernel
    alias_method :zrgss_udp_original_require, :require
    def require(name)
      result = zrgss_udp_original_require(name)
      ZRGSSUDPResilience.install if name.to_s.start_with?('socket')
      result
    end
    private :require, :zrgss_udp_original_require
  end
end
