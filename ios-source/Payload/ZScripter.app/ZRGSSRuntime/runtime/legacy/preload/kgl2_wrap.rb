                                                                     
                                                                            
                                                                         
                                                                       
                                                                                        
                                                                              
                                                                           
                                                                        
                                                                           
                                                                          
                                                                    
                           
                                                                            
                                           
                                    
                                              
                                                             
                                 
                                                                     
                                                                             
                                               

              
                          

                                                                       
                                                                           
                                 
                                                    

unless Win32API.method_defined? :mkxp_native_call
	require lambda { |zrgss_preload|
		[File.join(zrgss_preload, 'win32_wrap.rb'),
		 File.join(File.dirname(File.dirname(zrgss_preload)), 'preload', 'win32_wrap.rb')].find { |zrgss_path| File.file?(zrgss_path) } ||
			File.join(zrgss_preload, 'win32_wrap')
	}.call(File.dirname(File.expand_path(__FILE__)))
end
begin
	require 'objspace'
rescue LoadError
end

module KGL2_Impl
	class << self
		attr_accessor :initialized
		attr_accessor :light_blending
		attr_accessor :soft_shadows
		attr_accessor :framebuffer
		attr_accessor :shadowbuffer
	end

	self.initialized = false
	self.light_blending = false
	self.soft_shadows = false
	self.framebuffer = nil
	self.shadowbuffer = nil

	class KglVersion
		def call
			200
		end
	end

	                                                    
	                                                                
	class KglLoad
		def call
			return 102 if KGL2_Impl.initialized
			KGL2_Impl.initialized = true
			1
		end
	end

	                                                                                                   
	class KglBlank
		def call(bitmap_id)
			bitmap = ObjectSpace._id2ref(bitmap_id)
			bitmap.clear
			1
		end
	end

	                                                                 
	                                      
	                                                      
	                                                              
	                                                               
	                                                      
	class KglClear
		def call(bitmap_id, color_packed)
			bitmap = ObjectSpace._id2ref(bitmap_id)
			color = Color.new((color_packed >> 16) & 0xff, (color_packed >> 8) & 0xff, color_packed & 0xff, (color_packed >> 24) & 0xff)
			bitmap.fill_rect(bitmap.rect, color)
			1
		end
	end

	                                                                                                     
	class KglInvert
		def call(bitmap_id)
			bitmap = ObjectSpace._id2ref(bitmap_id)
			bitmap._kgl_invert
			1
		end
	end

	                                                                       
	                                                                                                                               
	class KglClone
		def call(dst_bitmap_id, src_bitmap_id)
			dst_bitmap = ObjectSpace._id2ref(dst_bitmap_id)
			src_bitmap = ObjectSpace._id2ref(src_bitmap_id)
			rect = dst_bitmap.rect
			return 112 if rect != src_bitmap.rect
			dst_bitmap.clear
			dst_bitmap.blt(0, 0, src_bitmap, rect)
			1
		end
	end

	                                                
	                                                                                         
	class KglBindFramebuffer
		def call(bitmap_id)
			return 101 unless KGL2_Impl.initialized
			bitmap = ObjectSpace._id2ref(bitmap_id)
			KGL2_Impl.framebuffer = bitmap
			1
		end
	end

	                                                
	                                                                                          
	class KglBindShadowbuffer
		def call(bitmap_id)
			return 101 unless KGL2_Impl.initialized
			bitmap = ObjectSpace._id2ref(bitmap_id)
			KGL2_Impl.shadowbuffer = bitmap
			1
		end
	end

	                                                       
	class KglUnbindFramebuffer
		def call
			KGL2_Impl.framebuffer = nil
			1
		end
	end

	                                                        
	class KglUnbindShadowbuffer
		def call
			KGL2_Impl.shadowbuffer = nil
			1
		end
	end

	                                                
	                                                                                                                                             
	class KglClearFramebuffer
		def call
			return 103 if KGL2_Impl.framebuffer.nil?
			KGL2_Impl.framebuffer.clear
			1
		end
	end

	                                                                                                                
	                                                                 
	class KglCompressAlpha
		def call(bitmap_id)
			bitmap = ObjectSpace._id2ref(bitmap_id)
			bitmap._kgl_compress_alpha
			1
		end
	end

	                                                                   
	                                                                 
	class KglLightBlending
		def call(enabled_integer)
			enabled = enabled_integer && enabled_integer != 0 ? true : false
			KGL2_Impl.light_blending = enabled
			1
		end
	end

	                                                
	                                                                                                     
	                                                                                                  
	class KglLightShader
		def call(bitmap_id, x, y, opacity)
			return 103 if KGL2_Impl.framebuffer.nil?
			bitmap = ObjectSpace._id2ref(bitmap_id)
			framebuffer_width = KGL2_Impl.framebuffer.width
			framebuffer_height = KGL2_Impl.framebuffer.height
			bitmap_width = bitmap.width
			bitmap_height = bitmap.height
			x = x.to_i
			y = y.to_i
			framebuffer_width -= [x, 0].min
			framebuffer_height -= [y, 0].min
			bitmap_width += [x, 0].max
			bitmap_height += [y, 0].max
			width = [framebuffer_width, bitmap_width].min - x.abs
			height = [framebuffer_height, bitmap_height].min - y.abs
			return 111 if width < 0 || height < 0
			framebuffer_x = [x, 0].max
			framebuffer_y = [y, 0].max
			bitmap_x = -[x, 0].min
			bitmap_y = -[y, 0].min
			opacity = opacity > 100 ? 255 : 0 unless KGL2_Impl.light_blending
			KGL2_Impl.framebuffer._kgl_subtract_rect(
				framebuffer_x,
				framebuffer_y,
				bitmap,
				Rect.new(
					bitmap_x,
					bitmap_y,
					width,
					height
				),
				opacity
			)
			1
		end
	end

	                                                                 
	                                                               
	class KglSoftShadows
		def call(enabled_integer)
			enabled = enabled_integer && enabled_integer != 0 ? true : false
			KGL2_Impl.soft_shadows = enabled
			1
		end
	end

	                                                 
	                                                                                                                       
	                                                                                    
	                                                                                                                           
	                                                        
	                                                                                                                                                  
	                                                                                                                                       
	                                                                                                             
	                                                                                                   
	                                                                                                        
	                                                                                                  
	                       
	                                                                                            
	                                                                                     
	                                                                                                                        
	                                                                                                                                                                         
	                                                                                         
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	                                                        
	class KglShadowShaderH
		def call(x1, x2, y)
			return 105 if KGL2_Impl.shadowbuffer.nil?
			KGL2_Impl.shadowbuffer._kgl_shadow_shader_h(x1, x2, y, KGL2_Impl.soft_shadows)
		end
	end

	                                                                                          
	class KglShadowShaderV
		def call(y1, y2, x)
			return 105 if KGL2_Impl.shadowbuffer.nil?
			KGL2_Impl.shadowbuffer._kgl_shadow_shader_v(y1, y2, x, false, KGL2_Impl.soft_shadows)
		end
	end

	                                                                                                                    
	                                                                                                
	class KglShadowShaderW
		def call(y1, y2, x)
			return 105 if KGL2_Impl.shadowbuffer.nil?
			KGL2_Impl.shadowbuffer._kgl_shadow_shader_v(y1, y2, x, true, KGL2_Impl.soft_shadows)
		end
	end
end

class Win32API
	alias_method :kgl2_native_initialize, :initialize
	def initialize(dll, func, *args)
		@dll = dll
		@func = func

		func[0, 1] = (func[0] && func[0, 1]).upcase

		begin
			if (dll == 'KGL2.klib' || dll.end_with?('/KGL2.klib') || dll.end_with?('\KGL2.klib')) && KGL2_Impl.const_defined?(func)
				@kgl2_wrap_impl = KGL2_Impl.const_get(func).new
				return
			end
		rescue Exception
		end

		kgl2_native_initialize(@dll, @func, *args)
	end

	alias_method :kgl2_native_call, :call
	def call(*args)
		if @kgl2_wrap_impl
			return @kgl2_wrap_impl.call(*args)
		end

		return kgl2_native_call(*args)
	end
end
