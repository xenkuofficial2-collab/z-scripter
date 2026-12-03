pass






import re as _re
import time as _time

_REAL_COLD = "cold"
_REAL_ARMED_FIRST = "armed-first"
_REAL_IMPORTING = "importing"
_REAL_ACTIVE = "active"
_REAL_RESETTING = "resetting"
_REAL_READY = "ready"
_REAL_ARMED_REUSE = "armed-reuse"
_REAL_DORMANT = "dormant"
_REAL_POISONED = "poisoned"

_REAL_STATE = _REAL_COLD
_REAL_RESUME_STATE = None
_REAL_IMPORT_COUNT = 0
_REAL_ORIGINAL_IMPORT_ALL = None
_REAL_RELOAD_ALL = None
_REAL_RELAUNCH_CONTRACT = None
_REAL_BACKUP_RESTORE = None
_REAL_BACKUP_FINGERPRINT = None
_REAL_PREIMPORT_MODULES = None
_REAL_CANONICAL_MODULES = {}
_REAL_PARENT_BINDINGS = {}
_REAL_PARENT_MODULES = {}
_REAL_TOP_NAMES = frozenset()
_REAL_TOP_VALUES = {}
_REAL_TOP_SET_VALUES = {}
_REAL_BASE_STORE_DICTS = {}
_REAL_BASE_STORE_MODULES = {}
_REAL_BASE_STORE_INITIALIZED = frozenset()
_REAL_BASE_MAIN_MODULE = None
_REAL_ENGINE_BUILTINS = {}
_REAL_ENGINE_META_PATH = ()
_REAL_PYGAME_BASELINE = None
_REAL_RESET_BINDINGS = ()
_REAL_RESET_OBJECT_BINDINGS = ()
_REAL_BACKUP_INSTANCE_NAMES = frozenset()
_REAL_BACKUP_EXCLUDED_BINDINGS = {}
_REAL_COMPILE_CACHE_CONTRACT = None
_REAL_SELECTED_NATIVE_MODULE_NAMESPACES = ()
_REAL_IMAGE_CACHE_TYPE = None
_REAL_IMAGE_CACHE_QUIT = None
_REAL_IMAGE_DECODE_POOL_TYPE = None
_REAL_IMAGE_DECODE_POOL_SHUTDOWN = None
_REAL_NATIVE_CONTROL = None
_REAL_NATIVE_MEDIA_CLEANUP = None
_REAL_NATIVE_PUBLISH_INTERACTION_STATE = None
_REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD = None
_REAL_NATIVE_PUBLISH_STARTUP_PROGRESS = None
_REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION = None
_REAL_NATIVE_PLATFORM = None
_REAL_NATIVE_OPEN_URL = None
_REAL_NATIVE_SPEAK = None
_REAL_NATIVE_STOP_SPEECH = None
_REAL_NATIVE_APPLE_TTS = None
_REAL_MULTIPERSISTENT_ORIGINAL = None
_REAL_MULTIPERSISTENT_LOCK = _threading.RLock()
_REAL_PERIODIC_CALLBACK = None
_REAL_INTERACTION_CALLBACK = None
_REAL_EXCEPTION_HANDLER = None
_REAL_FONT_LOADER_OWNER = None
_REAL_FONT_LOADER_ORIGINAL = None
_REAL_FONT_LOADER_WRAPPER = None
_REAL_SHADER_SOURCE_OWNER = None
_REAL_SHADER_SOURCE_ORIGINAL = None
_REAL_SHADER_SOURCE_WRAPPER = None
_REAL_SHADER_GET_ORIGINAL = None
_REAL_SHADER_GET_WRAPPER = None
_SHADER_SOURCE_NORMALIZING = [False]
_REAL_SCRIPT_READER_OWNER = None
_REAL_SCRIPT_READER_ORIGINAL = None
_REAL_SCRIPT_READER_WRAPPER = None
_REAL_RPA2_READER_OWNER = None
_REAL_RPA2_READER_ORIGINAL = None
_REAL_RPA2_READER_WRAPPER = None
_REAL_LIVE_COMPOSITE_OWNER = None
_REAL_LIVE_COMPOSITE_ORIGINAL = None
_REAL_LIVE_COMPOSITE_WRAPPER = None
_REAL_MEDIA_CHANNEL_OWNER = None
_REAL_MEDIA_CHANNEL_ORIGINAL = None
_REAL_MEDIA_CHANNEL_WRAPPER = None
_REAL_AUDIO_RESERVE_OWNER = None
_REAL_AUDIO_RESERVE_ORIGINAL = None
_REAL_AUDIO_RESERVE_WRAPPER = None
_AUDIO_CHANNEL_RESERVE = 256
_SESSION_LOG_ROOT = None
_SESSION_GAME_ROOT = None
_SESSION_EXACT_RELEASE = None
_SESSION_CONFIGURATION_FLAGS = 0
_SESSION_STARTUP_MODE = 0
_SESSION_FIRST_INTERACTION = False
_SESSION_FIRST_FRAME = False
_SESSION_GC_FROZEN = False
_SESSION_STARTUP_STAGE = 0
_SESSION_STARTUP_STAGE_COMPLETE = False
_SESSION_STARTUP_UNITS = (0, 0)
_SESSION_STARTUP_PROBE = None
_SESSION_STARTUP_INITCODE = None
_SESSION_SCRIPT_LOAD_REASONS = None
_SESSION_TAGGED_RPYC_READER = None
_SESSION_ARCHIVED_SCRIPT_SHADOWING = None
_SESSION_RUNTIME_COMPAT_BINDINGS = []
_SESSION_RUNTIME_COMPAT_CALLBACKS = []
_SESSION_RUNTIME_COMPAT_MODULES = []
_SESSION_THREAD_GUARD_BINDINGS = []
_SESSION_TEARDOWN_ACTIVE = False
_SESSION_SOCKET_GUARD = None
_SESSION_SOCKET_TIMEOUT_SECONDS = 5.0
_SESSION_PARSE_ERROR_REPORTS = None
_SESSION_FAULT_SNAPSHOT_REPORTS = None
_zs_recent_interactions = []
_ZS_RECENT_INTERACTIONS_LIMIT = 32
_ZS_INTERACTION_STEP_COUNT = 0
_ZS_FAULT_SNAPSHOT_WRITTEN_ID = None
_ZS_START_INTERACT_CALLBACK = None
_SESSION_FOREIGN_SAVE_REASONS = None
_SESSION_ARCHIVE_INDEX_REASONS = None
_SESSION_UNKNOWN_CONFIG_REASONS = None
_SESSION_MODIFIED_ENGINE_REASONS = None
_SESSION_RESIZE_TEXTURE_OWNER = None
_SESSION_RESIZE_TEXTURE_ORIGINAL = None
_SESSION_RESIZE_TEXTURE_WRAPPER = None
_SESSION_FULLSCREEN_GUARD = None
_SESSION_RENDERER_INFO_BINDINGS = ()
_SESSION_DRAW_SCREEN_OWNER = None
_SESSION_DRAW_SCREEN_ORIGINAL = None
_SESSION_DRAW_SCREEN_WRAPPER = None
_SESSION_FRAME_WAIT_BINDINGS = {}
_SESSION_FRAME_FLIP_BINDING = None
_FRAME_VIEWPORT_NATIVE_OWNER = None
_FRAME_VIEWPORT_PUBLISHER = None
_SESSION_SCREENSHOT_OWNER = None
_SESSION_SCREENSHOT_ORIGINAL = None
_SESSION_SCREENSHOT_WRAPPER = None
_SESSION_QUIT_EVENT_OWNER = None
_SESSION_QUIT_EVENT_ORIGINAL = None
_SESSION_QUIT_EVENT_WRAPPER = None
_SESSION_ICLOUD_PERSISTENT_BINDING = None
_SESSION_RELAUNCH_BINDING = None
_SESSION_UTTER_RESTART_BINDING = None
_PENDING_SAME_GAME_SESSION = None
_SESSION_OWNER_THREAD_ID = None
_PUBLISHED_RUNTIME_EXCEPTION = object()
_SESSION_PENDING_RUNTIME_EXCEPTION = None
_SESSION_IOS_STEAM_BINDING = None
_SESSION_ANDROID_COMPAT = None
_SESSION_RESTRICTED_MODULES = {}
_SESSION_RESTRICTED_BINDINGS = {}
_BASE_TEMPDIR = _tempfile.tempdir
_BASE_MONOTONIC = _time.monotonic
_BASE_SLEEP = _time.sleep
_BASE_THREAD_ENUMERATE = _threading.enumerate
_BASE_THREAD_GET_IDENT = _threading.get_ident
_BASE_THREAD_JOIN = _threading.Thread.join
_BASE_THREAD_TYPE = _threading.Thread
_BASE_THREAD_IS_ALIVE = _threading.Thread.is_alive





_PROCESS_NATIVE_MODULES = frozenset(
    ("_hashlib", "_scproxy", "_socket", "select", "_ssl")
)
_PROCESS_NATIVE_EXTENSION_SUFFIXES = tuple(
    _importlib_machinery.EXTENSION_SUFFIXES
)






_TRANSIENT_THREAD_QUIESCE_SECONDS = 2.0

_NATIVE_CONTROL_STOP = 1
_NATIVE_CONTROL_AUTO = 2
_NATIVE_CONTROL_SKIP = 4
_NATIVE_CONTROL_BACKLOG = 8
_NATIVE_CONTROL_ROLLBACK_COUNT_MASK = 15 << 4
_NATIVE_CONTROL_ENABLE_SKIP_UNREAD = 1 << 8
_NATIVE_CONTROL_DISABLE_SKIP_UNREAD = 1 << 9
_SESSION_SKIP_EVENT_BINDING = None
_NATIVE_CONTROL_MASK = (
    _NATIVE_CONTROL_STOP | _NATIVE_CONTROL_AUTO | _NATIVE_CONTROL_SKIP | _NATIVE_CONTROL_BACKLOG | _NATIVE_CONTROL_ROLLBACK_COUNT_MASK
    | _NATIVE_CONTROL_ENABLE_SKIP_UNREAD | _NATIVE_CONTROL_DISABLE_SKIP_UNREAD
)

_CONFIGURATION_START_AUTO = 1
_CONFIGURATION_ROLLBACK_GESTURE = 2
_CONFIGURATION_SKIP_UNSEEN_TEXT = 8
_CONFIGURATION_SAFE_MODE = 64
_CONFIGURATION_MASK = (
    _CONFIGURATION_START_AUTO
    | _CONFIGURATION_ROLLBACK_GESTURE
    | _CONFIGURATION_SKIP_UNSEEN_TEXT
    | 16 | 32 | _CONFIGURATION_SAFE_MODE | 128 | 256
)

_STARTUP_STAGE_HOST = 1
_STARTUP_STAGE_SDL = 2
_STARTUP_STAGE_PYTHON = 3
_STARTUP_STAGE_FRAMEWORK = 4
_STARTUP_STAGE_GAME_RESOURCES = 5
_STARTUP_STAGE_SCRIPT = 6
_STARTUP_STAGE_PERSISTENT_DATA = 7
_STARTUP_STAGE_GAME_INITIALIZATION = 8
_STARTUP_STAGE_ANALYSIS = 9
_STARTUP_STAGE_SCREEN_PREPARATION = 10
_STARTUP_STAGE_RENDERER = 11
_STARTUP_STAGE_FIRST_INTERACTION = 12
_STARTUP_STAGE_FIRST_FRAME = 13

_STARTUP_COLD = 1
_STARTUP_REUSED = 2
_STARTUP_STAGE_STARTED = 4
_STARTUP_STAGE_COMPLETED = 8
_STARTUP_FIRST_FRAME = 16

_IOS_BACKUP_NAME_BLACKLIST = frozenset(
    (
        
        
        
        
        "renpy.error.report_exception",
        "renpy.display.screen.profile_log",
        "renpy.sl2.slast.profile_log",
        "renpy.memory.memory_log",
        
        
        "renpy.audio.audio.init",
    )
)

_RETAINED_NAMESPACE_EXEMPTIONS = {
    "renpy.pygame.display": frozenset(("init_done", "main_done")),
    "renpy.pygame.mouse": frozenset(("active_cursor",)),
    "renpy.pygame.surface": frozenset(("total_size",)),
    "pygame_sdl2.display": frozenset(("init_done", "main_done")),
    "pygame_sdl2.mouse": frozenset(("active_cursor",)),
    "pygame_sdl2.surface": frozenset(("total_size",)),
}


def _canonical_pygame(renpy):
    pass







    candidates = (
        getattr(renpy, "pygame", None),
        _sys.modules.get("pygame_sdl2"),
        _sys.modules.get("pygame"),
    )
    pygame = next((candidate for candidate in candidates if candidate is not None), None)
    if pygame is None:
        return None
    for name in ("pygame_sdl2", "pygame"):
        candidate = _sys.modules.get(name)
        if candidate is not None and candidate is not pygame:
            raise RuntimeError(f"canonical pygame alias changed identity: {name}")
    return pygame


def _bind_exact_pygame_sprite(renpy):
    pass







    pygame = _canonical_pygame(renpy)
    if pygame is None:
        raise RuntimeError("canonical pygame facade is unavailable")

    canonical_name = None
    renpy_pygame = vars(renpy).get("pygame")
    if renpy_pygame is not None:
        if renpy_pygame is not pygame:
            raise RuntimeError("renpy.pygame changed canonical identity")
        if _sys.modules.get("renpy.pygame") is not pygame:
            raise RuntimeError("renpy.pygame module binding changed identity")
        canonical_name = "renpy.pygame"

    facade_names = []
    for name in ("pygame_sdl2", "pygame"):
        facade = _sys.modules.get(name)
        if facade is None:
            _sys.modules[name] = pygame
        elif facade is not pygame:
            raise RuntimeError(f"canonical pygame alias changed identity: {name}")
        facade_names.append(name)
        if canonical_name is None and name == "pygame_sdl2":
            canonical_name = name
    if canonical_name is None:
        canonical_name = "pygame"

    sprite = vars(pygame).get("sprite")
    if sprite is None:
        sprite_name = canonical_name + ".sprite"
        try:
            sprite = _importlib.import_module(sprite_name)
        except ModuleNotFoundError as exc:
            if exc.name != sprite_name:
                raise
            return pygame, None, tuple(facade_names)
    try:
        sprite_namespace = vars(sprite)
    except TypeError as exc:
        raise RuntimeError("exact pygame sprite module has an invalid shape") from exc
    if not isinstance(sprite_namespace.get("Sprite"), type):
        raise RuntimeError("exact pygame sprite module does not expose Sprite")

    if renpy_pygame is pygame:
        facade_names.insert(0, "renpy.pygame")
    for name in facade_names:
        alias_name = name + ".sprite"
        alias = _sys.modules.get(alias_name)
        if alias is not None and alias is not sprite:
            raise RuntimeError(
                f"canonical pygame sprite alias changed identity: {alias_name}"
            )
        _sys.modules[alias_name] = sprite
    pygame.sprite = sprite
    return pygame, sprite, tuple(facade_names)


def _pygame_role_module(role):
    for prefix in ("renpy.pygame", "pygame_sdl2", "pygame"):
        module = _sys.modules.get(f"{prefix}.{role}")
        if module is not None:
            return module
    return None


def _engine_module_name(name):
    return (
        name == "renpy"
        or name.startswith("renpy.")
        or name == "pygame"
        or name.startswith("pygame.")
        or name == "pygame_sdl2"
        or name.startswith("pygame_sdl2.")
        or name == "store"
        or name.startswith("store.")
        or name == "_renpy"
    )


def _is_process_native_module(name, module):
    if module is None:
        return False
    
    
    
    
    try:
        spec = vars(module).get("__spec__")
        origin = None if spec is None else vars(spec).get("origin")
    except TypeError:
        return False
    if name in _sys.builtin_module_names:
        return origin == "built-in"
    return (
        name in _PROCESS_NATIVE_MODULES
        and isinstance(origin, str)
        and any(
            origin.endswith(suffix)
            for suffix in _PROCESS_NATIVE_EXTENSION_SUFFIXES
        )
    )


def _is_exact_engine_native_module(name, module):
    pass
    return _engine_module_name(name) and _is_process_native_module(name, module)


def _is_inactive_union_python_module(name, module):
    
    
    
    
    membership = _SELECTED_NATIVE_MEMBERSHIP
    if (not _engine_module_name(name) or name not in _sys.builtin_module_names
            or not callable(membership) or membership(name)):
        return False
    try:
        spec = vars(module).get("__spec__")
        namespace = {} if spec is None else vars(spec)
    except TypeError:
        return False
    return (
        namespace.get("name") == name
        and isinstance(namespace.get("loader"), (
            _importlib_machinery.SourceFileLoader,
            _importlib_machinery.SourcelessFileLoader,
        ))
        and isinstance(namespace.get("origin"), str)
        and namespace["origin"] != "built-in"
    )


def _is_selected_native_module(name, module):
    pass







    if module is None or not _engine_module_name(name):
        return False
    membership = _SELECTED_NATIVE_MEMBERSHIP
    if not callable(membership):
        return False
    try:
        spec = vars(module).get("__spec__")
        origin = None if spec is None else vars(spec).get("origin")
        return origin == "built-in" and bool(membership(name))
    except (TypeError, ValueError):
        return False


def _parent_module_namespace(parent):
    pass
    try:
        namespace = vars(parent)
    except TypeError as exc:
        raise RuntimeError("parent module has no inspectable namespace") from exc
    if not isinstance(namespace, dict):
        raise RuntimeError("parent module has an invalid namespace")
    return namespace


def _detach_parent_binding(name, module):
    parent_name, separator, child_name = name.rpartition(".")
    if not separator:
        return
    parent = _sys.modules.get(parent_name)
    if parent is None:
        return
    try:
        namespace = _parent_module_namespace(parent)
        if namespace.get(child_name) is module:
            namespace.pop(child_name)
    except Exception:
        
        
        raise RuntimeError(f"could not detach module binding {name!r}")


_RESTRICTED_MODULE_NAMES = _RESTRICTED_MODULE_NAMES | {"ctypes.util"}
_install_native_restricted_ctypes = _install_restricted_ctypes


def _install_restricted_ctypes():
    pass







    _install_native_restricted_ctypes()
    ctypes = _sys.modules["ctypes"]
    inert_type = type(ctypes.c_int)

    class _InertProcessLibrary:
        pass







        _name = None
        _handle = 0

        def __getattr__(self, name):
            raise AttributeError(name)

        def __getitem__(self, name):
            raise AttributeError(name)

    class CDLL:
        def __new__(cls, name, *args, **kwargs):
            if name is None or name == "":
                return _InertProcessLibrary()
            raise OSError(f"dlopen({name!r}): library is not available on iOS")

    class PyDLL(CDLL):
        pass

    class LibraryLoader:
        def __init__(self, dlltype):
            self._dlltype = dlltype

        def LoadLibrary(self, name):
            return self._dlltype(name)

        def __getattr__(self, name):
            if name.startswith("_"):
                raise AttributeError(name)
            return self.LoadLibrary(name)

        __getitem__ = LoadLibrary

    class _InertCPointer(metaclass=inert_type):
        def __init__(self, value=None):
            self.contents = value

        def __bool__(self):
            return self.contents is not None

    pointer_types = {}

    def POINTER(target):
        pointer_type = pointer_types.get(target)
        if pointer_type is None:
            name = target if isinstance(target, str) else target.__name__
            pointer_type = inert_type(
                f"LP_{name}", (_InertCPointer,), {"_type_": target}
            )
            pointer_types[target] = pointer_type
        return pointer_type

    def pointer(value):
        return POINTER(type(value))(value)

    def byref(value, offset=0):
        return value

    def cast(obj, typ):
        
        if callable(typ):
            try:
                return typ(obj)
            except Exception:
                try:
                    return typ()
                except Exception:
                    return obj
        return obj

    def sizeof(obj):
        del obj
        return 0

    def alignment(obj):
        del obj
        return 1

    def addressof(obj):
        del obj
        return 0

    class _UnicodeBuffer:
        def __init__(self, text):
            self._text = text

        @property
        def value(self):
            return self._text.split("\0", 1)[0]

        @value.setter
        def value(self, new_value):
            self._text = str(new_value)

        @property
        def raw(self):
            return self._text

        def __len__(self):
            return len(self._text)

    def create_unicode_buffer(init, size=None):
        if isinstance(init, int):
            if init < 0 or init > 64 * 1024 * 1024:
                raise ValueError("buffer size out of range")
            return _UnicodeBuffer("\0" * init)
        text = str(init)
        if size is None:
            return _UnicodeBuffer(text + "\0")
        if not isinstance(size, int) or size < len(text) or size > 64 * 1024 * 1024:
            raise ValueError("buffer size out of range")
        return _UnicodeBuffer(text + ("\0" * (size - len(text))))

    def get_errno():
        return 0

    def set_errno(value):
        del value
        return 0

    util = _types.ModuleType("ctypes.util")
    util.find_library = lambda name: None

    
    
    
    for name in ("BigEndianStructure", "LittleEndianStructure"):
        setattr(ctypes, name, inert_type(name, (ctypes.Structure,), {}))
    for name in ("BigEndianUnion", "LittleEndianUnion"):
        setattr(ctypes, name, inert_type(name, (ctypes.Union,), {}))
    ctypes.CDLL = CDLL
    ctypes.PyDLL = PyDLL
    ctypes.LibraryLoader = LibraryLoader
    ctypes.cdll = LibraryLoader(CDLL)
    ctypes.pydll = LibraryLoader(PyDLL)
    ctypes.POINTER = POINTER
    ctypes.pointer = pointer
    ctypes.byref = byref
    ctypes.cast = cast
    ctypes.sizeof = sizeof
    ctypes.alignment = alignment
    ctypes.addressof = addressof
    ctypes.create_unicode_buffer = create_unicode_buffer
    ctypes.get_errno = get_errno
    ctypes.set_errno = set_errno
    ctypes.util = util
    _sys.modules["ctypes.util"] = util


_RESTRICTED_MODULE_NAMES = _RESTRICTED_MODULE_NAMES | {"_multiprocessing"}
_install_native_denied_module_stubs = _install_denied_module_stubs


def _denied_faulthandler_module():
    pass





    module = _types.ModuleType("faulthandler")
    module.enable = lambda *args, **kwargs: None
    module.disable = lambda *args, **kwargs: None
    module.is_enabled = lambda: False
    module.dump_traceback = lambda *args, **kwargs: None
    module.dump_traceback_later = lambda *args, **kwargs: None
    module.cancel_dump_traceback_later = lambda: None
    module.register = lambda *args, **kwargs: None
    module.unregister = lambda *args, **kwargs: False
    return module


class _StringBuffer(bytearray):
    pass

    @property
    def raw(self):
        return bytes(self)

    @property
    def value(self):
        return bytes(self).split(b"\0", 1)[0]


def _create_string_buffer(init, size=None):
    pass





    if isinstance(init, bytes):
        length = len(init) + 1 if size is None else size
        if len(init) > length:
            raise ValueError("byte string too long")
        return _StringBuffer(init.ljust(length, b"\0"))
    if isinstance(init, int):
        return _StringBuffer(init)
    raise TypeError(init)


def _install_denied_module_stubs():
    pass









    _install_native_denied_module_stubs()
    try:
        _importlib.import_module("_multiprocessing")
    except ImportError:
        module = _types.ModuleType("_multiprocessing")
        module.flags = {}
        _sys.modules["_multiprocessing"] = module
    try:
        _importlib.import_module("faulthandler")
    except ImportError:
        _sys.modules["faulthandler"] = _denied_faulthandler_module()
    restricted_ctypes = _sys.modules.get("ctypes")
    if restricted_ctypes is not None and "create_string_buffer" not in vars(restricted_ctypes):
        restricted_ctypes.create_string_buffer = _create_string_buffer


_install_native_restricted_subprocess = _install_restricted_subprocess


def _process_listing_header(args, kwargs):
    pass







    command = args[0] if args else kwargs.get("args")
    if isinstance(command, bytes):
        command = command.decode("utf-8", "replace")
    if isinstance(command, str):
        if not kwargs.get("shell"):
            command = (command,)
        else:
            command = command.split()
    if not isinstance(command, (list, tuple)) or not command:
        return None
    words = [w.decode("utf-8", "replace") if isinstance(w, bytes) else w for w in command]
    if not all(isinstance(w, (str, _os.PathLike)) for w in words):
        return None
    if _os.path.basename(_os.fspath(words[0])) != "ps":
        return None
    columns = []
    for index, word in enumerate(words[1:], 1):
        if not isinstance(word, str):
            continue
        if word in ("-o", "-O", "--format", "-format") and index + 1 < len(words):
            value = words[index + 1]
        elif word.startswith("--format="):
            value = word.partition("=")[2]
        else:
            continue
        if isinstance(value, str):
            columns.extend(name.partition("=")[0].upper()
                           for name in value.replace(",", " ").split()
                           if not name.partition("=")[1])
    return " ".join(columns or ("PID", "TTY", "TIME", "CMD")) + "\n"


def _install_restricted_subprocess(*args):
    pass
    _install_native_restricted_subprocess(*args)
    module = _sys.modules["subprocess"]
    entry_points = (module.Popen.__init__, module.call, module.check_output, module.run,
                    module.getoutput, module.getstatusoutput)
    cells = [function.__closure__[function.__code__.co_freevars.index("start")]
             for function in entry_points]
    cell = cells[0]
    if any(other is not cell for other in cells):
        raise RuntimeError("native subprocess stand-in changed shape")
    native_start = cell.cell_contents

    def start(args, kwargs):
        header = _process_listing_header(args, kwargs)
        return native_start(args, kwargs) if header is None else header

    cell.cell_contents = start


def _capture_restricted_modules():
    global _SESSION_RESTRICTED_MODULES
    global _SESSION_RESTRICTED_BINDINGS
    modules = {}
    for name in _RESTRICTED_MODULE_NAMES:
        module = _sys.modules.get(name)
        if module is None:
            raise RuntimeError(f"restricted compatibility module is missing: {name}")
        modules[name] = module
    _SESSION_RESTRICTED_MODULES = modules
    _SESSION_RESTRICTED_BINDINGS = _capture_parent_bindings(modules)


def _reassert_restricted_modules(errors):
    for name, expected in _SESSION_RESTRICTED_MODULES.items():
        if _sys.modules.get(name) is not expected:
            _sys.modules[name] = expected
            errors.append(f"restricted compatibility module identity changed: {name}")
    for (parent_name, child_name), expected in _SESSION_RESTRICTED_BINDINGS.items():
        parent = _sys.modules.get(parent_name)
        if (
            parent is not None
            and _parent_module_namespace(parent).get(child_name) is not expected
        ):
            _parent_module_namespace(parent)[child_name] = expected
            errors.append(
                f"restricted compatibility parent binding changed: {parent_name}.{child_name}"
            )


def _backup_fingerprint(renpy):
    backup = getattr(renpy, "backup", None)
    if backup is None:
        raise RuntimeError("Ren'Py backup object is missing")
    payload = getattr(backup, "objects_pickle", None)
    names = getattr(backup, "names", None)
    variables = getattr(backup, "variables", None)
    if not isinstance(payload, bytes) or not isinstance(names, dict) or not isinstance(variables, dict):
        raise RuntimeError("Ren'Py backup object has an unexpected shape")

    
    
    payload_copy = bytes(bytearray(payload))
    name_shape = []
    for module, fields in names.items():
        module_name = getattr(module, "__name__", None)
        if not isinstance(module_name, str):
            raise RuntimeError("Ren'Py backup contains a nameless module")
        name_shape.append((module_name, tuple(sorted(str(field) for field in fields))))

    variable_shape = []
    for key, object_identifier in variables.items():
        if not isinstance(key, tuple) or len(key) != 2:
            raise RuntimeError("Ren'Py backup contains a malformed variable key")
        module, field = key
        module_name = getattr(module, "__name__", None)
        if not isinstance(module_name, str):
            raise RuntimeError("Ren'Py backup variable has a nameless module")
        variable_shape.append((module_name, str(field), int(object_identifier)))

    return (
        id(backup),
        id(type(backup)),
        payload_copy,
        tuple(sorted(name_shape)),
        tuple(sorted(variable_shape)),
    )


def _run_initial_import_with_reusable_backup(renpy, pristine_import_all):
    pass








    if not callable(pristine_import_all):
        raise RuntimeError("Ren'Py pristine import lifecycle is unavailable")

    backup_type = getattr(renpy, "Backup", None)
    if not callable(backup_type):
        raise RuntimeError("Ren'Py reusable-backup capability is unavailable")
    original_backup_module = vars(backup_type).get("backup_module")
    if not callable(original_backup_module):
        raise RuntimeError("Ren'Py backup-module lifecycle is unavailable")

    def backup_module_with_host_type_contract(instance, module):
        _prepare_backup_module_value_contract(renpy, module)
        return original_backup_module(instance, module)

    backup_type.backup_module = backup_module_with_host_type_contract
    try:
        backup = getattr(renpy, "backup", None)
        if backup is not None and callable(getattr(backup, "restore", None)):
            pristine_import_all()
            return

        renpy_namespace = vars(renpy)
        if "mobile" not in renpy_namespace:
            
            
            
            pristine_import_all()
            return
        post_import = getattr(renpy, "post_import", None)
        if not callable(post_import):
            raise RuntimeError("Ren'Py post-import lifecycle is unavailable")
        exports = getattr(renpy, "exports", None)

        def post_import_with_reusable_backup():
            current_mobile = renpy_namespace["mobile"]
            try:
                renpy.mobile = False
                _prepare_backup_exclusion_contract(renpy)
                captured = backup_type()
            finally:
                renpy.mobile = current_mobile
            if captured is None or not callable(
                getattr(captured, "restore", None)
            ):
                raise RuntimeError("Ren'Py reusable backup has an invalid shape")
            renpy.backup = captured
            return post_import()

        renpy.post_import = post_import_with_reusable_backup
        try:
            pristine_import_all()
        finally:
            renpy.post_import = post_import
            if (
                exports is not None
                and getattr(exports, "post_import", None)
                is post_import_with_reusable_backup
            ):
                exports.post_import = post_import
    finally:
        if (
            vars(backup_type).get("backup_module")
            is backup_module_with_host_type_contract
        ):
            backup_type.backup_module = original_backup_module
        else:
            raise RuntimeError("Ren'Py backup-module lifecycle changed during import")


def _ensure_reusable_engine_backup(renpy):
    pass
    backup = getattr(renpy, "backup", None)
    if backup is None or not callable(getattr(backup, "restore", None)):
        raise RuntimeError("Ren'Py reusable backup has an invalid shape")
    return backup


def _prepare_backup_exclusion_contract(renpy):
    pass









    global _REAL_BACKUP_EXCLUDED_BINDINGS

    _REAL_BACKUP_EXCLUDED_BINDINGS = {}
    for module_name, module in tuple(_sys.modules.items()):
        if module is None or not (
            module_name == "renpy" or module_name.startswith("renpy.")
        ):
            continue
        _prepare_backup_module_value_contract(renpy, module)


def _prepare_backup_module_value_contract(renpy, module):
    pass
    global _REAL_BACKUP_EXCLUDED_BINDINGS

    try:
        module_name = vars(module).get("__name__")
    except TypeError:
        return
    if (
        not isinstance(module_name, str)
        or not module_name.startswith("renpy")
    ):
        return

    backup_blacklist = getattr(renpy, "backup_blacklist", None)
    type_blacklist = getattr(renpy, "type_blacklist", None)
    name_blacklist = getattr(renpy, "name_blacklist", None)
    if (
        not isinstance(backup_blacklist, set)
        or not isinstance(type_blacklist, tuple)
        or not isinstance(name_blacklist, set)
    ):
        raise RuntimeError("Ren'Py backup policy has an unexpected shape")
    if module_name in backup_blacklist or module_name.startswith(
        "renpy.styledata"
    ):
        return

    compat = vars(renpy).get("compat")
    try:
        pickle_module = vars(compat).get("pickle")
    except TypeError:
        pickle_module = None
    dumps = None if pickle_module is None else getattr(pickle_module, "dumps", None)
    if not callable(dumps):
        raise RuntimeError("Ren'Py compatibility pickle is unavailable")

    if (module_name == "renpy.python" and
            ("CompileCache" in vars(module) or "compile_cache" in vars(module))):
        _capture_compile_cache_contract(renpy, module)

    for field, value in tuple(vars(module).items()):
        if field.startswith("__") and field.endswith("__"):
            continue
        if isinstance(value, type_blacklist):
            continue
        qualified_name = f"{module_name}.{field}"
        if qualified_name in name_blacklist:
            continue
        try:
            dumps(value, highest=True)
        except Exception:
            existing = _REAL_BACKUP_EXCLUDED_BINDINGS.get(
                (module_name, field)
            )
            if existing is not None and existing is not value:
                raise RuntimeError(
                    f"backup-excluded binding conflicts: {qualified_name}"
                )
            _REAL_BACKUP_EXCLUDED_BINDINGS[module_name, field] = value
            name_blacklist.add(qualified_name)


def _restore_backup_excluded_bindings():
    pass
    for (module_name, field), expected in (
        _REAL_BACKUP_EXCLUDED_BINDINGS.items()
    ):
        module = _sys.modules.get(module_name)
        if module is None:
            raise RuntimeError(
                f"backup-excluded binding owner is unavailable: {module_name}"
            )
        vars(module)[field] = expected


def _validate_backup_excluded_bindings():
    for (module_name, field), expected in (
        _REAL_BACKUP_EXCLUDED_BINDINGS.items()
    ):
        module = _sys.modules.get(module_name)
        if module is None or vars(module).get(field) is not expected:
            raise RuntimeError(
                "backup-excluded binding changed: "
                f"{module_name}.{field}"
            )


def _capture_parent_bindings(modules):
    bindings = {}
    for name, module in modules.items():
        parent_name, separator, child_name = name.rpartition(".")
        if not separator:
            continue
        parent = _sys.modules.get(parent_name)
        if (
            parent is not None
            and _parent_module_namespace(parent).get(child_name) is module
        ):
            bindings[parent_name, child_name] = module
    return bindings


def _require_callable(owner, name, description):
    function = getattr(owner, name, None)
    if not callable(function):
        raise RuntimeError(f"{description} is unavailable")
    return function


def _capture_mutable_container(owner, name, accepted_type):
    value = getattr(owner, name, None)
    if not isinstance(value, accepted_type):
        raise RuntimeError(f"retained container has an unexpected shape: {name}")
    if isinstance(value, dict):
        contents = dict(value)
    elif isinstance(value, list):
        contents = tuple(value)
    elif isinstance(value, set):
        contents = frozenset(value)
    else:
        raise RuntimeError(f"unsupported retained container type: {name}")
    return owner, name, value, contents


def _capture_optional_mutable_container(owner, name, accepted_type):
    pass
    if owner is None:
        return None
    namespace = vars(owner)
    if name not in namespace:
        return None
    return _capture_mutable_container(owner, name, accepted_type)


def _renpy_importer_owner(renpy):
    pass
    
    
    
    
    renpy_namespace = vars(renpy)
    for name in ("importer", "loader"):
        owner = renpy_namespace.get(name)
        try:
            namespace = vars(owner)
        except TypeError:
            continue
        if callable(namespace.get("quit_importer")) and callable(
            namespace.get("init_importer")
        ):
            return owner
    return None


def _restore_mutable_container(record):
    owner, name, target, contents = record
    current = getattr(owner, name, None)
    if current is not target:
        clear = getattr(current, "clear", None)
        if callable(clear):
            clear()
        setattr(owner, name, target)
    target.clear()
    if isinstance(target, dict):
        target.update(contents)
    elif isinstance(target, list):
        target.extend(contents)
    elif isinstance(target, set):
        target.update(contents)
    else:
        raise RuntimeError(f"retained container changed shape: {name}")


def _validate_mutable_container(record):
    owner, name, target, contents = record
    if getattr(owner, name, None) is not target:
        raise RuntimeError(f"retained container identity changed: {name}")
    if isinstance(target, dict):
        current = dict(target)
    elif isinstance(target, list):
        current = tuple(target)
    elif isinstance(target, set):
        current = frozenset(target)
    else:
        raise RuntimeError(f"retained container changed shape: {name}")
    if current != contents:
        raise RuntimeError(f"retained container contents changed: {name}")


def _capture_module_namespace(module):
    name = getattr(module, "__name__", None)
    if not isinstance(name, str):
        raise RuntimeError("retained namespace belongs to a nameless module")
    values = dict(vars(module))
    return module, name, frozenset(values), values


def _restore_module_namespace(record):
    module, module_name, names, values = record
    current = vars(module)
    for name in tuple(current):
        if name not in names:
            current.pop(name, None)
    exemptions = _RETAINED_NAMESPACE_EXEMPTIONS.get(module_name, frozenset())
    for name, expected in values.items():
        if name not in exemptions and current.get(name) is not expected:
            current[name] = expected


def _validate_module_namespace(record):
    module, module_name, names, values = record
    current = vars(module)
    if frozenset(current) != names:
        raise RuntimeError(f"retained module namespace shape changed: {module_name}")
    exemptions = _RETAINED_NAMESPACE_EXEMPTIONS.get(module_name, frozenset())
    for name, expected in values.items():
        if name not in exemptions and current.get(name) is not expected:
            raise RuntimeError(
                f"retained module binding changed: {module_name}.{name}"
            )


def _restore_selected_native_module_namespaces():
    pass
    for record in _REAL_SELECTED_NATIVE_MODULE_NAMESPACES:
        _restore_module_namespace(record)


def _capture_pygame_baseline(renpy):
    global _REAL_PYGAME_BASELINE

    pygame = _canonical_pygame(renpy)
    event = getattr(pygame, "event", None)
    key = getattr(pygame, "key", None)
    mouse = getattr(pygame, "mouse", None)
    display = getattr(pygame, "display", None)
    if any(value is None for value in (pygame, event, key, mouse, display)):
        raise RuntimeError("retained pygame modules are unavailable")

    sdl_version = getattr(pygame, "SDL_VERSION_TUPLE", ())
    sdl3 = isinstance(sdl_version, tuple) and sdl_version[:1] == (3,)

    init_functions = getattr(pygame, "init_functions", None)
    quit_functions = getattr(pygame, "quit_functions", None)
    event_names = getattr(event, "event_names", None)
    display_hints = getattr(display, "_pygame_hints", None)
    if not isinstance(init_functions, list) or not isinstance(quit_functions, list):
        raise RuntimeError("pygame callback registry has an unexpected shape")
    if not isinstance(event_names, dict):
        raise RuntimeError("pygame event-name registry has an unexpected shape")
    if not isinstance(display_hints, dict):
        raise RuntimeError("pygame hint registry has an unexpected shape")

    call_specs = {
        "pygame_init": (pygame, "init", "pygame init"),
        "pygame_quit": (pygame, "quit", "pygame quit"),
        "event_clear": (event, "clear", "pygame event drain"),
        "event_copy": (event, "copy_event_queue", "pygame event-queue probe"),
        "event_enable_all": (event, "set_blocked", "pygame event-filter reset"),
        "event_release_grab": (event, "set_grab", "pygame pointer-grab reset"),
        "event_set_mousewheel": (
            event,
            "set_mousewheel_buttons",
            "pygame mouse-wheel mode reset",
        ),
        "event_get_mousewheel": (
            event,
            "get_mousewheel_buttons",
            "pygame mouse-wheel mode probe",
        ),
        "key_stop_text_input": (key, "stop_text_input", "pygame text-input stop"),
        "key_clear_text_rect": (
            key,
            "set_text_input_rect",
            "pygame text-input rectangle reset",
        ),
        "key_clear_mods": (key, "set_mods", "pygame key-modifier reset"),
        "key_get_mods": (key, "get_mods", "pygame key-modifier probe"),
        "mouse_reset": (mouse, "reset", "pygame mouse reset"),
        "mouse_quit": (mouse, "quit", "pygame mouse quit"),
        "mouse_set_visible": (
            mouse,
            "set_visible",
            "pygame cursor visibility reset",
        ),
        "display_quit": (display, "quit", "pygame display quit"),
        "display_get_init": (display, "get_init", "pygame display init probe"),
        "display_get_surface": (display, "get_surface", "pygame surface probe"),
        "display_get_window": (display, "get_window", "pygame window probe"),
    }
    
    
    
    if not sdl3:
        call_specs.update({
            "register_init": (pygame, "register_init", "pygame init registration"),
            "register_quit": (pygame, "register_quit", "pygame quit registration"),
        })
    calls = {
        key_name: _require_callable(owner, attribute, description)
        for key_name, (owner, attribute, description) in call_specs.items()
    }
    bindings = tuple(
        (owner, attribute, calls[key_name])
        for key_name, (owner, attribute, _description) in call_specs.items()
    )

    queue = calls["event_copy"]()
    if not isinstance(queue, list) or queue:
        raise RuntimeError("pygame event queue was not empty at import baseline")

    mousewheel_buttons = calls["event_get_mousewheel"]()
    if not isinstance(mousewheel_buttons, bool):
        raise RuntimeError("pygame mouse-wheel mode has an unexpected shape")

    io_role = "iostream" if sdl3 else "rwobject"
    required_module_names = ("power", io_role)
    retained_modules = {
        name: _pygame_role_module(name) for name in required_module_names
    }
    missing_modules = [name for name, module in retained_modules.items() if module is None]
    if missing_modules:
        raise RuntimeError(
            "retained pygame modules are missing: " + ", ".join(missing_modules)
        )

    noevent = getattr(event, "NOEVENT_EVENT", None)
    noevent_state = getattr(noevent, "__dict__", None)
    if not isinstance(noevent_state, dict):
        raise RuntimeError("pygame no-event singleton has an unexpected shape")
    event_lock = getattr(event, "lock", None)
    if event_lock is None:
        raise RuntimeError("pygame event lock is unavailable")

    namespace_modules = {}
    retained_module_aliases = []
    seen_namespace_modules = set()
    for name, module in tuple(_sys.modules.items()):
        if module is None or not (
            name == "renpy.pygame"
            or name.startswith("renpy.pygame.")
            or name == "pygame_sdl2"
            or name.startswith("pygame_sdl2.")
            or name == "pygame"
            or name.startswith("pygame.")
        ):
            continue
        
        
        
        
        retained_module_aliases.append((name, module))
        identity = id(module)
        if identity in seen_namespace_modules:
            continue
        seen_namespace_modules.add(identity)
        namespace_modules[name] = module
    namespace_modules["renpy.log"] = renpy.log
    namespace_modules["renpy.object"] = renpy.object
    module_namespaces = tuple(
        _capture_module_namespace(module)
        for name, module in sorted(namespace_modules.items())
    )

    
    
    
    optional_native_containers = [
        _capture_optional_mutable_container(
            retained_modules["power"], "powerstate_to_name", dict
        ),
        _capture_optional_mutable_container(
            retained_modules[io_role], "whence_mapping", dict
        ),
        _capture_optional_mutable_container(
            _pygame_role_module("compat"), "__all__", list
        ),
    ]
    extra_containers = [
        record for record in optional_native_containers if record is not None
    ] + [
        _capture_mutable_container(renpy.log, "log_cache", dict),
        _capture_mutable_container(renpy.object, "sentinels", dict),
    ]
    
    
    
    
    
    sysfont = _pygame_role_module("sysfont")
    if sysfont is not None:
        sysfont_namespace = vars(sysfont)
        for name, accepted_type in (
            ("Sysfonts", dict),
            ("Sysalias", dict),
            ("_XP_default_font_files", list),
            ("_OSX_default_font_files", dict),
        ):
            if name in sysfont_namespace:
                extra_containers.append(
                    _capture_mutable_container(sysfont, name, accepted_type)
                )
    extra_containers = tuple(extra_containers)

    
    
    
    
    
    facade_aliases = tuple(
        (name, pygame)
        for name in ("pygame_sdl2", "pygame")
    )
    sprite = _pygame_role_module("sprite")
    sprite_aliases = (
        tuple(
            (name + ".sprite", sprite)
            for name in ("renpy.pygame", "pygame_sdl2", "pygame")
            if _sys.modules.get(name) is pygame
        )
        if sprite is not None
        else ()
    )
    stable_bindings = [
        (event, "lock", event_lock),
        (event, "NOEVENT_EVENT", noevent),
    ]
    if sprite is not None:
        stable_bindings.insert(0, (pygame, "sprite", sprite))
    _REAL_PYGAME_BASELINE = {
        "pygame": pygame,
        "event": event,
        "key": key,
        "mouse": mouse,
        "display": display,
        "bindings": bindings,
        "calls": calls,
        "init_functions": init_functions,
        "init_function_values": tuple(init_functions),
        "quit_functions": quit_functions,
        "quit_function_values": tuple(quit_functions),
        "event_names": event_names,
        "event_name_values": dict(event_names),
        "display_hints": display_hints,
        "display_hint_values": dict(display_hints),
        "stable_bindings": tuple(stable_bindings),
        "facade_aliases": facade_aliases,
        "sprite_aliases": sprite_aliases,
        
        
        
        "retained_module_aliases": tuple(retained_module_aliases),
        "noevent": noevent,
        "noevent_values": dict(noevent_state),
        "extra_containers": extra_containers,
        "module_namespaces": module_namespaces,
        "scalar_value_presence": tuple(
            (owner, name, name in vars(owner), value_key)
            for owner, name, value_key in (
                (display, "default_icon", "display_default_icon"),
                (display, "default_title", "display_default_title"),
                (display, "default_swap_control", "display_default_swap_control"),
                (key, "text_input", "key_text_input"),
                (mouse, "active_cursor", "mouse_active_cursor"),
            )
        ),
        "display_default_icon": getattr(display, "default_icon", None),
        "display_default_title": getattr(display, "default_title", None),
        "display_default_swap_control": getattr(display, "default_swap_control", None),
        "mousewheel_buttons": mousewheel_buttons,
        "key_text_input": vars(key).get("text_input"),
        
        
        "mouse_active_cursor": None,
    }


def _capture_reset_dependencies(renpy):
    global _REAL_RESET_BINDINGS
    global _REAL_RESET_OBJECT_BINDINGS
    global _REAL_BACKUP_INSTANCE_NAMES
    global _REAL_IMAGE_CACHE_TYPE
    global _REAL_IMAGE_CACHE_QUIT
    global _REAL_MULTIPERSISTENT_ORIGINAL
    global _REAL_FONT_LOADER_OWNER
    global _REAL_FONT_LOADER_ORIGINAL
    global _REAL_FONT_LOADER_WRAPPER
    global _REAL_FONT_LOADER_OWNER
    global _REAL_FONT_LOADER_ORIGINAL
    global _REAL_FONT_LOADER_WRAPPER
    global _REAL_MULTIPERSISTENT_ORIGINAL

    cache_owner = renpy.display.im
    cache = getattr(cache_owner, "cache", None)
    if cache is None:
        raise RuntimeError("Ren'Py image cache is unavailable")
    cache_quit = getattr(type(cache), "quit", None)
    if not callable(cache_quit):
        raise RuntimeError("Ren'Py image-cache quit implementation is unavailable")
    _REAL_IMAGE_CACHE_TYPE = type(cache)
    _REAL_IMAGE_CACHE_QUIT = cache_quit
    _capture_image_decode_pool_contract(cache_owner, cache)

    importer_owner = _renpy_importer_owner(renpy)
    if importer_owner is None:
        raise RuntimeError("Ren'Py importer lifecycle is unavailable")

    binding_specs = [
        (renpy.audio.audio, "quit", "Ren'Py audio quit"),
        (renpy.style, "reset", "Ren'Py style reset"),
        (cache, "quit", "Ren'Py image-cache quit"),
        (cache_owner, "reset_module", "Ren'Py image-cache reset"),
        (importer_owner, "quit_importer", "Ren'Py importer quit"),
        (renpy.exports, "free_memory", "Ren'Py memory release"),
        (renpy.display.render, "mark_sweep", "Ren'Py render sweep"),
    ]
    
    
    
    
    test_module = vars(renpy).get("test")
    try:
        test_execution = vars(test_module).get("testexecution")
        test_reload = vars(test_execution).get("on_reload")
    except TypeError:
        test_execution = None
        test_reload = None
    if callable(test_reload):
        binding_specs.append(
            (
                test_execution,
                "on_reload",
                "Ren'Py test reload callback",
            )
        )
    _REAL_RESET_BINDINGS = tuple(
        (owner, name, _require_callable(owner, name, description))
        for owner, name, description in binding_specs
    )
    _REAL_RESET_OBJECT_BINDINGS = ((cache_owner, "cache", cache),)

    backup = getattr(renpy, "backup", None)
    backup_state = getattr(backup, "__dict__", None)
    if not isinstance(backup_state, dict):
        raise RuntimeError("Ren'Py backup instance has an unexpected shape")
    _REAL_BACKUP_INSTANCE_NAMES = frozenset(backup_state)



def _capture_image_decode_pool_contract(cache_owner, cache):
    global _REAL_IMAGE_DECODE_POOL_TYPE
    global _REAL_IMAGE_DECODE_POOL_SHUTDOWN
    _REAL_IMAGE_DECODE_POOL_TYPE = None
    _REAL_IMAGE_DECODE_POOL_SHUTDOWN = None
    if "decode_pool" in vars(cache):
        
        
        
        from concurrent.futures import ThreadPoolExecutor
        if getattr(cache_owner, "ThreadPoolExecutor", None) is not ThreadPoolExecutor:
            raise RuntimeError("Ren'Py image decode-pool implementation changed")
        _REAL_IMAGE_DECODE_POOL_TYPE = ThreadPoolExecutor
        _REAL_IMAGE_DECODE_POOL_SHUTDOWN = ThreadPoolExecutor.shutdown



def _shutdown_current_image_cache(renpy):
    cache = getattr(renpy.display.im, "cache", None)
    if type(cache) is not _REAL_IMAGE_CACHE_TYPE:
        raise RuntimeError("Ren'Py image-cache identity changed")
    if not callable(_REAL_IMAGE_CACHE_QUIT):
        raise RuntimeError("Ren'Py image-cache quit implementation is unavailable")

    
    
    _REAL_IMAGE_CACHE_QUIT(cache)
    preload_thread = getattr(cache, "preload_thread", None)
    is_alive = getattr(preload_thread, "is_alive", None)
    if callable(is_alive) and is_alive():
        raise RuntimeError("Ren'Py image-cache preloader survived quit")
    _shutdown_image_decode_pool(cache)


def _shutdown_image_decode_pool(cache):
    pool = vars(cache).get("decode_pool")
    if pool is None:
        return
    if type(pool) is not _REAL_IMAGE_DECODE_POOL_TYPE:
        raise RuntimeError("Ren'Py image decode-pool identity changed")
    if not callable(_REAL_IMAGE_DECODE_POOL_SHUTDOWN):
        raise RuntimeError("Ren'Py image decode-pool shutdown is unavailable")
    thread_set = vars(pool).get("_threads")
    if type(thread_set) is not set or any(type(thread) is not _BASE_THREAD_TYPE for thread in thread_set):
        raise RuntimeError("Ren'Py image decode-pool worker ownership changed")
    threads = tuple(thread_set)
    
    
    
    _REAL_IMAGE_DECODE_POOL_SHUTDOWN(pool, wait=False, cancel_futures=True)
    if vars(pool).get("_threads") is not thread_set or thread_set != set(threads):
        raise RuntimeError("Ren'Py image decode-pool workers changed during shutdown")
    deadline = _BASE_MONOTONIC() + _TRANSIENT_THREAD_QUIESCE_SECONDS
    for thread in threads:
        remaining = max(0.0, deadline - _BASE_MONOTONIC())
        _BASE_THREAD_JOIN(thread, remaining)
    if any(_BASE_THREAD_IS_ALIVE(thread) for thread in threads):
        raise RuntimeError("Ren'Py image decode-pool workers survived shutdown")
    if vars(cache).get("decode_pool") is not pool:
        raise RuntimeError("Ren'Py image decode-pool owner changed during shutdown")
    
    


def _run_reload_with_dormant_owners(renpy):
    pass
    game = getattr(renpy, "game", None)
    display = getattr(renpy, "display", None)
    exports = getattr(renpy, "exports", None)
    if game is None or display is None or exports is None:
        raise RuntimeError("Ren'Py reset ownership namespaces are unavailable")

    game_interface = getattr(game, "interface", None)
    display_interface = getattr(display, "interface", None)
    if game_interface is not display_interface:
        raise RuntimeError("Ren'Py interface ownership slots diverged")
    draw = getattr(display, "draw", None)
    if game_interface is None and draw is not None:
        raise RuntimeError("Ren'Py draw owner exists without an interface")
    if draw is not None and not callable(getattr(draw, "quit", None)):
        raise RuntimeError("Ren'Py draw owner cannot be shut down")
    game_log = getattr(game, "log", None)
    if (
        game_log is not None
        and not isinstance(getattr(game_log, "mutated", None), dict)
    ):
        raise RuntimeError("Ren'Py rollback mutation owner has an invalid shape")

    free_memory = getattr(exports, "free_memory", None)
    if not callable(free_memory):
        raise RuntimeError("Ren'Py memory-release owner is unavailable")

    def no_interface_free_memory():
        return None

    class DormantDraw:
        def kill_textures(self):
            return None

        def quit(self):
            return None

        def deinit(self):
            return None

    class DormantMutationLog:
        def __init__(self):
            self.mutated = {}

    dormant_draw = None
    dormant_log = None
    if draw is None:
        
        
        
        
        dormant_draw = DormantDraw()
        display.draw = dormant_draw
    if game_log is None:
        dormant_log = DormantMutationLog()
        game.log = dormant_log
    if game_interface is None:
        exports.free_memory = no_interface_free_memory
    try:
        _REAL_RELOAD_ALL()
    finally:
        exports.free_memory = free_memory
        if getattr(display, "draw", None) is dormant_draw:
            display.draw = None
        if getattr(game, "log", None) is dormant_log:
            game.log = None


def _reassert_reset_dependencies(renpy):
    for owner, name, expected in _REAL_RESET_OBJECT_BINDINGS:
        setattr(owner, name, expected)
    for owner, name, expected in _REAL_RESET_BINDINGS:
        setattr(owner, name, expected)

    backup = getattr(renpy, "backup", None)
    state = getattr(backup, "__dict__", None)
    if not isinstance(state, dict):
        raise RuntimeError("Ren'Py backup instance changed shape")
    for name in tuple(state):
        if name not in _REAL_BACKUP_INSTANCE_NAMES:
            del state[name]
    if frozenset(state) != _REAL_BACKUP_INSTANCE_NAMES:
        raise RuntimeError("Ren'Py backup instance lost baseline state")


def _restart_image_cache_for_reuse(renpy):
    cache_owner = renpy.display.im
    previous = getattr(cache_owner, "cache", None)
    previous_thread = getattr(previous, "preload_thread", None)
    previous_is_alive = getattr(previous_thread, "is_alive", None)
    if callable(previous_is_alive) and previous_is_alive():
        raise RuntimeError("Ren'Py image-cache preloader survived session cleanup")

    reset_module = _require_callable(
        cache_owner,
        "reset_module",
        "Ren'Py image-cache reset",
    )
    reset_module()
    current = getattr(cache_owner, "cache", None)
    try:
        if current is None or current is previous:
            raise RuntimeError("Ren'Py image cache was not recreated for reuse")

        if not getattr(renpy, "emscripten", False):
            current_thread = getattr(current, "preload_thread", None)
            current_is_alive = getattr(current_thread, "is_alive", None)
            if not callable(current_is_alive) or not current_is_alive():
                raise RuntimeError("Ren'Py image-cache preloader did not restart")
    except BaseException:
        if current is not None and current is not previous:
            quit_cache = getattr(current, "quit", None)
            if callable(quit_cache):
                quit_cache()
        raise


def _restore_list_binding(owner, name, target, values):
    current = getattr(owner, name, None)
    if current is not target:
        if isinstance(current, list):
            current.clear()
        setattr(owner, name, target)
    target[:] = values


def _restore_dict_binding(owner, name, target, values):
    current = getattr(owner, name, None)
    if current is not target:
        if isinstance(current, dict):
            current.clear()
        setattr(owner, name, target)
    target.clear()
    target.update(values)


def _restore_pygame_bindings_and_registries():
    baseline = _REAL_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        raise RuntimeError("pygame retention baseline is unavailable")

    for record in baseline["module_namespaces"]:
        _restore_module_namespace(record)
    
    
    
    
    
    for name, expected in baseline["retained_module_aliases"]:
        _sys.modules[name] = expected
    for owner, name, expected in baseline["bindings"]:
        setattr(owner, name, expected)
    for owner, name, expected in baseline["stable_bindings"]:
        setattr(owner, name, expected)
    pygame = baseline["pygame"]
    _restore_list_binding(
        pygame,
        "init_functions",
        baseline["init_functions"],
        baseline["init_function_values"],
    )
    _restore_list_binding(
        pygame,
        "quit_functions",
        baseline["quit_functions"],
        baseline["quit_function_values"],
    )


def _restore_pygame_value_state():
    baseline = _REAL_PYGAME_BASELINE
    event = baseline["event"]
    display = baseline["display"]

    _restore_dict_binding(
        event,
        "event_names",
        baseline["event_names"],
        baseline["event_name_values"],
    )
    _restore_dict_binding(
        display,
        "_pygame_hints",
        baseline["display_hints"],
        baseline["display_hint_values"],
    )
    
    
    
    
    for owner, name, present, value_key in baseline["scalar_value_presence"]:
        if present:
            vars(owner)[name] = baseline[value_key]
        else:
            vars(owner).pop(name, None)
    noevent_state = getattr(baseline["noevent"], "__dict__", None)
    if not isinstance(noevent_state, dict):
        raise RuntimeError("pygame no-event singleton changed shape")
    noevent_state.clear()
    noevent_state.update(baseline["noevent_values"])
    for record in baseline["extra_containers"]:
        _restore_mutable_container(record)
    baseline["calls"]["event_set_mousewheel"](
        baseline["mousewheel_buttons"]
    )


def _validate_pygame_baseline():
    baseline = _REAL_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        raise RuntimeError("pygame retention baseline is unavailable")
    for record in baseline["module_namespaces"]:
        _validate_module_namespace(record)
    for owner, name, expected in baseline["bindings"]:
        if getattr(owner, name, None) is not expected:
            raise RuntimeError(f"pygame retained API binding changed: {name}")
    for owner, name, expected in baseline["stable_bindings"]:
        if getattr(owner, name, None) is not expected:
            raise RuntimeError(f"pygame retained object binding changed: {name}")
    for name, expected in baseline["facade_aliases"]:
        if _sys.modules.get(name) is not expected:
            raise RuntimeError(f"pygame facade alias changed identity: {name}")
    for name, expected in baseline["sprite_aliases"]:
        if _sys.modules.get(name) is not expected:
            raise RuntimeError(f"pygame sprite alias changed identity: {name}")
    for name, expected in baseline["retained_module_aliases"]:
        if _sys.modules.get(name) is not expected:
            raise RuntimeError(
                f"retained pygame module alias changed identity: {name}"
            )

    pygame = baseline["pygame"]
    if getattr(pygame, "init_functions", None) is not baseline["init_functions"] or tuple(
        baseline["init_functions"]
    ) != baseline["init_function_values"]:
        raise RuntimeError("pygame init callback registry did not reset")
    if getattr(pygame, "quit_functions", None) is not baseline["quit_functions"] or tuple(
        baseline["quit_functions"]
    ) != baseline["quit_function_values"]:
        raise RuntimeError("pygame quit callback registry did not reset")

    event = baseline["event"]
    display = baseline["display"]
    key = baseline["key"]
    mouse = baseline["mouse"]
    if getattr(event, "event_names", None) is not baseline["event_names"] or dict(
        baseline["event_names"]
    ) != baseline["event_name_values"]:
        raise RuntimeError("pygame event-name registry did not reset")
    calls = baseline["calls"]
    if calls["event_copy"]():
        raise RuntimeError("pygame event queue survived reset")
    if calls["event_get_mousewheel"]() is not baseline["mousewheel_buttons"]:
        raise RuntimeError("pygame mouse-wheel mode did not reset")
    if getattr(key, "text_input", None) is not baseline["key_text_input"]:
        raise RuntimeError("pygame text-input state did not reset")
    if calls["key_get_mods"]() != 0:
        raise RuntimeError("pygame key modifiers did not reset")
    if getattr(mouse, "active_cursor", None) is not baseline["mouse_active_cursor"]:
        raise RuntimeError("pygame cursor state did not reset")
    if getattr(baseline["noevent"], "__dict__", None) != baseline["noevent_values"]:
        raise RuntimeError("pygame no-event singleton did not reset")
    if getattr(display, "_pygame_hints", None) is not baseline["display_hints"] or dict(
        baseline["display_hints"]
    ) != baseline["display_hint_values"]:
        raise RuntimeError("pygame hint registry did not reset")
    for name, key_name in (
        ("default_icon", "display_default_icon"),
        ("default_title", "display_default_title"),
        ("default_swap_control", "display_default_swap_control"),
    ):
        if getattr(display, name, None) is not baseline[key_name]:
            raise RuntimeError(f"pygame display default did not reset: {name}")
    if calls["display_get_init"]():
        raise RuntimeError("renpy.pygame display remained initialized after quit")
    if calls["display_get_surface"]() is not None:
        raise RuntimeError("renpy.pygame window surface survived quit")
    if calls["display_get_window"]() is not None:
        raise RuntimeError("renpy.pygame window survived quit")
    for record in baseline["extra_containers"]:
        _validate_mutable_container(record)


def _shutdown_retained_pygame(errors):
    baseline = _REAL_PYGAME_BASELINE
    try:
        _restore_pygame_bindings_and_registries()
    except Exception as exc:
        errors.append(f"could not restore pygame API baseline: {type(exc).__name__}: {exc}")
        return

    calls = baseline["calls"]

    
    
    
    
    for description, function, arguments in (
        ("stop pygame text input", calls["key_stop_text_input"], ()),
        ("clear pygame text-input rectangle", calls["key_clear_text_rect"], (None,)),
        ("clear pygame key modifiers", calls["key_clear_mods"], (0,)),
    ):
        try:
            function(*arguments)
        except Exception as exc:
            errors.append(f"could not {description}: {type(exc).__name__}: {exc}")

    try:
        if calls["display_get_window"]() is not None:
            calls["mouse_set_visible"](True)
            calls["event_release_grab"](False)
    except Exception as exc:
        errors.append(f"could not release pygame pointer grab: {type(exc).__name__}: {exc}")
    try:
        calls["event_enable_all"](None)
    except Exception as exc:
        errors.append(f"could not reset pygame event filters: {type(exc).__name__}: {exc}")
    try:
        calls["event_clear"]()
    except Exception as exc:
        errors.append(f"could not drain pygame event queue: {type(exc).__name__}: {exc}")

    for description, function in (
        ("reset pygame cursor", calls["mouse_reset"]),
        ("release pygame cursor", calls["mouse_quit"]),
    ):
        try:
            function()
        except Exception as exc:
            errors.append(f"could not {description}: {type(exc).__name__}: {exc}")

    try:
        
        
        _restore_pygame_value_state()
    except Exception as exc:
        errors.append(f"could not restore pygame values before quit: {type(exc).__name__}: {exc}")

    
    
    
    
    
    
    try:
        calls["display_quit"]()
    except Exception as exc:
        errors.append(f"could not quit pygame display: {type(exc).__name__}: {exc}")

    try:
        calls["pygame_quit"]()
    except Exception as exc:
        errors.append(f"could not quit pygame: {type(exc).__name__}: {exc}")

    try:
        _restore_pygame_bindings_and_registries()
        _restore_pygame_value_state()
        _validate_pygame_baseline()
    except Exception as exc:
        errors.append(f"pygame retained-state reset failed: {type(exc).__name__}: {exc}")


def _capture_engine_baseline(renpy):
    global _REAL_BACKUP_FINGERPRINT
    global _REAL_CANONICAL_MODULES
    global _REAL_PARENT_BINDINGS
    global _REAL_PARENT_MODULES
    global _REAL_BASE_STORE_DICTS
    global _REAL_BASE_STORE_MODULES
    global _REAL_BASE_STORE_INITIALIZED
    global _REAL_BACKUP_RESTORE
    global _REAL_ENGINE_BUILTINS
    global _REAL_ENGINE_META_PATH
    global _REAL_PREIMPORT_MODULES
    global _REAL_TOP_NAMES
    global _REAL_TOP_VALUES
    global _REAL_TOP_SET_VALUES
    global _REAL_SELECTED_NATIVE_MODULE_NAMESPACES
    global _REAL_RELAUNCH_CONTRACT

    _bind_exact_pygame_sprite(renpy)

    modules = {}
    for name, module in tuple(_sys.modules.items()):
        if module is None:
            continue
        if (
            _engine_module_name(name)
            or _is_process_native_module(name, module)
            or name not in _REAL_PREIMPORT_MODULES
        ):
            modules[name] = module

    if modules.get("renpy") is not renpy:
        raise RuntimeError("canonical Ren'Py module was not imported")

    backup = getattr(renpy, "backup", None)
    restore = getattr(type(backup), "restore", None)
    if not callable(restore):
        raise RuntimeError("Ren'Py backup restore hook is missing")

    python_module = getattr(renpy, "python", None)
    store_dicts = getattr(python_module, "store_dicts", None)
    store_modules = getattr(python_module, "store_modules", None)
    initialized = getattr(python_module, "initialized_store_dicts", None)
    if not isinstance(store_dicts, dict) or not isinstance(store_modules, dict) or not isinstance(initialized, set):
        raise RuntimeError("Ren'Py store registry has an unexpected shape")

    _REAL_CANONICAL_MODULES = modules
    _REAL_PARENT_BINDINGS = _capture_parent_bindings(modules)
    _REAL_PARENT_MODULES = {
        parent_name: _sys.modules[parent_name]
        for parent_name, _ in _REAL_PARENT_BINDINGS
        if parent_name in _sys.modules
    }
    _REAL_BACKUP_FINGERPRINT = _backup_fingerprint(renpy)
    _REAL_BACKUP_RESTORE = restore
    _REAL_BASE_STORE_DICTS = dict(store_dicts)
    _REAL_BASE_STORE_MODULES = dict(store_modules)
    _REAL_BASE_STORE_INITIALIZED = frozenset(initialized)
    _REAL_ENGINE_BUILTINS = dict(vars(_builtins))
    _REAL_ENGINE_META_PATH = tuple(_sys.meta_path)
    _REAL_TOP_NAMES = frozenset(vars(renpy))
    _REAL_TOP_VALUES = dict(vars(renpy))
    _REAL_TOP_VALUES["__main__"] = _REAL_BASE_MAIN_MODULE
    _REAL_TOP_SET_VALUES = {
        name: frozenset(value)
        for name, value in _REAL_TOP_VALUES.items()
        if name in ("backup_blacklist", "name_blacklist") and isinstance(value, set)
    }
    _REAL_SELECTED_NATIVE_MODULE_NAMESPACES = tuple(
        _capture_module_namespace(module)
        for name, module in sorted(modules.items())
        if _is_selected_native_module(name, module)
    )
    _capture_pygame_baseline(renpy)
    _capture_reset_dependencies(renpy)
    _REAL_RELAUNCH_CONTRACT = _capture_host_relaunch_contract(renpy)
    _REAL_PREIMPORT_MODULES = None


def _project_embedded_media_capabilities(renpy):
    pass
    config = getattr(renpy, "config", None)
    if config is None:
        return
    if not vars(config).get("hw_video", False):
        return
    audio = _sys.modules.get("renpy.audio.audio")
    ios_video_channel = (
        None if audio is None
        else vars(audio).get("IOSVideoChannel")
    )
    if not callable(ios_video_channel):
        
        
        
        config.hw_video = False


def _bind_embedded_media_channel_fallback(renpy):
    pass








    global _REAL_MEDIA_CHANNEL_OWNER
    global _REAL_MEDIA_CHANNEL_ORIGINAL
    global _REAL_MEDIA_CHANNEL_WRAPPER

    audio = _sys.modules.get("renpy.audio.audio")
    if audio is None:
        audio = getattr(getattr(renpy, "audio", None), "audio", None)
    if audio is None:
        return

    def bind_engine_aliases(original, wrapper):
        pass
        owners = [audio, getattr(renpy, "music", None)]
        owners.extend(
            module
            for name, module in list(_sys.modules.items())
            if name == "renpy" or name.startswith("renpy.")
        )
        visited = set()
        for owner in owners:
            if owner is None or id(owner) in visited:
                continue
            visited.add(id(owner))
            namespace = vars(owner)
            current = namespace.get("register_channel")
            if current is original or current is wrapper:
                setattr(owner, "register_channel", wrapper)

    if _REAL_MEDIA_CHANNEL_OWNER is audio:
        if not callable(_REAL_MEDIA_CHANNEL_WRAPPER):
            raise RuntimeError("Ren'Py media channel fallback is unavailable")
        bind_engine_aliases(
            _REAL_MEDIA_CHANNEL_ORIGINAL,
            _REAL_MEDIA_CHANNEL_WRAPPER,
        )
        return
    if _REAL_MEDIA_CHANNEL_OWNER is not None:
        raise RuntimeError(
            "Ren'Py media channel fallback crossed an exact engine boundary"
        )
    original = getattr(audio, "register_channel", None)
    if not callable(original):
        return

    def register_channel(*args, **kwargs):
        config = getattr(renpy, "config", None)
        if (
            config is not None
            and vars(config).get("hw_video", False)
            and (
                getattr(renpy, "android", False)
                or not callable(vars(audio).get("IOSVideoChannel"))
            )
        ):
            
            
            config.hw_video = False
        return original(*args, **kwargs)

    _REAL_MEDIA_CHANNEL_OWNER = audio
    _REAL_MEDIA_CHANNEL_ORIGINAL = original
    _REAL_MEDIA_CHANNEL_WRAPPER = register_channel
    bind_engine_aliases(original, register_channel)


def _bind_audio_channel_reserve(renpy):
    pass









    global _REAL_AUDIO_RESERVE_OWNER
    global _REAL_AUDIO_RESERVE_ORIGINAL
    global _REAL_AUDIO_RESERVE_WRAPPER

    audio = _sys.modules.get("renpy.audio.audio")
    if audio is None:
        audio = getattr(getattr(renpy, "audio", None), "audio", None)
    if audio is None:
        return
    if _REAL_AUDIO_RESERVE_OWNER is audio:
        if not callable(_REAL_AUDIO_RESERVE_WRAPPER):
            raise RuntimeError("Ren'Py audio channel reserve is unavailable")
        current = vars(audio).get("init")
        if current is _REAL_AUDIO_RESERVE_ORIGINAL:
            audio.init = _REAL_AUDIO_RESERVE_WRAPPER
        return
    if _REAL_AUDIO_RESERVE_OWNER is not None:
        raise RuntimeError(
            "Ren'Py audio channel reserve crossed an exact engine boundary"
        )
    original = vars(audio).get("init")
    if not callable(original):
        return

    def init(*args, **kwargs):
        
        
        if vars(audio).get("pcm_ok", False) is None:
            backend = vars(audio).get("renpysound")
            reserve = getattr(backend, "queue_depth", None)
            if callable(reserve):
                reserve(_AUDIO_CHANNEL_RESERVE - 1)
        return original(*args, **kwargs)

    _REAL_AUDIO_RESERVE_OWNER = audio
    _REAL_AUDIO_RESERVE_ORIGINAL = original
    _REAL_AUDIO_RESERVE_WRAPPER = init
    audio.init = init


def _adopt_process_native_modules():
    for name in set(_sys.builtin_module_names) | _PROCESS_NATIVE_MODULES:
        module = _sys.modules.get(name)
        if module is None:
            continue
        existing = _REAL_CANONICAL_MODULES.get(name)
        if existing is not None and existing is not module:
            raise RuntimeError(f"builtin engine module identity changed: {name}")
        if not _is_process_native_module(name, module):
            if _is_inactive_union_python_module(name, module):
                continue
            raise RuntimeError(f"process-native module has an invalid origin: {name}")
        if existing is None:
            _REAL_CANONICAL_MODULES[name] = module
            bindings = _capture_parent_bindings({name: module})
            _REAL_PARENT_BINDINGS.update(bindings)
            for parent_name, _ in bindings:
                parent = _sys.modules.get(parent_name)
                if parent is not None:
                    _REAL_PARENT_MODULES[parent_name] = parent


def _validate_engine_baseline(include_selected_native_modules=True):
    renpy = _sys.modules.get("renpy")
    if renpy is None or _REAL_CANONICAL_MODULES.get("renpy") is not renpy:
        raise RuntimeError("canonical Ren'Py module identity changed")
    if getattr(renpy, "import_all", None) is not _guarded_import_all:
        raise RuntimeError("Ren'Py import_all lifecycle guard changed")
    if getattr(getattr(renpy, "exports", None), "import_all", None) is not _guarded_import_all:
        raise RuntimeError("Ren'Py exports.import_all lifecycle guard changed")
    if getattr(getattr(renpy, "bootstrap", None), "get_alternate_base", None) is not _host_get_alternate_base:
        raise RuntimeError("Ren'Py alternate-base host override changed")
    if getattr(getattr(renpy, "exports", None), "get_alternate_base", None) is not _host_get_alternate_base:
        raise RuntimeError("Ren'Py exports alternate-base host override changed")
    reload_all = getattr(renpy, "reload_all", None)
    restart = globals().get("_SESSION_UTTER_RESTART_BINDING")
    if reload_all is not _REAL_RELOAD_ALL and (
            restart is None or reload_all is not restart[2]):
        raise RuntimeError("Ren'Py reload_all hook changed")
    if globals().get("_REAL_RELAUNCH_CONTRACT") is not None:
        _validate_host_relaunch_contract(renpy)
    backup = getattr(renpy, "backup", None)
    if getattr(type(backup), "restore", None) is not _REAL_BACKUP_RESTORE:
        raise RuntimeError("Ren'Py backup restore hook changed")
    _validate_backup_excluded_bindings()
    if include_selected_native_modules:
        for record in _REAL_SELECTED_NATIVE_MODULE_NAMESPACES:
            _validate_module_namespace(record)

    for name, expected in _REAL_CANONICAL_MODULES.items():
        if _sys.modules.get(name) is not expected:
            raise RuntimeError(f"canonical engine module identity changed: {name}")
    for (parent_name, child_name), expected in _REAL_PARENT_BINDINGS.items():
        module_name = f"{parent_name}.{child_name}"
        strict_binding = _engine_module_name(module_name) or _is_process_native_module(
            module_name,
            expected,
        )
        parent = _sys.modules.get(parent_name)
        expected_parent = _REAL_PARENT_MODULES.get(parent_name)
        if parent is not expected_parent:
            if strict_binding or expected_parent is None:
                raise RuntimeError(
                    f"canonical engine parent changed: {parent_name}"
                )
            _sys.modules[parent_name] = expected_parent
            parent = expected_parent
        if _parent_module_namespace(parent).get(child_name) is expected:
            continue

        if strict_binding:
            raise RuntimeError(
                f"canonical engine parent binding changed: {module_name}"
            )

        
        
        
        
        
        
        try:
            _parent_module_namespace(parent)[child_name] = expected
        except Exception as exc:
            raise RuntimeError(
                f"could not restore canonical dependency binding {module_name}: "
                f"{type(exc).__name__}: {exc}"
            ) from exc
    if _backup_fingerprint(renpy) != _REAL_BACKUP_FINGERPRINT:
        raise RuntimeError("Ren'Py backup fingerprint changed")
    for name in ("issubmodule", "post_import"):
        if getattr(renpy, name, None) is not _REAL_TOP_VALUES.get(name):
            raise RuntimeError(f"Ren'Py reload dependency changed: {name}")
    for name, expected in _REAL_TOP_SET_VALUES.items():
        current = getattr(renpy, name, None)
        if current is not _REAL_TOP_VALUES[name] or frozenset(current) != expected:
            raise RuntimeError(f"Ren'Py reload set changed: {name}")


def _unwrap_game_reload_all(renpy):
    pass









    if vars(renpy).get("reload_all") is not _REAL_RELOAD_ALL:
        renpy.reload_all = _REAL_RELOAD_ALL


def _restore_renpy_top(renpy):
    for name in tuple(vars(renpy)):
        if name not in _REAL_TOP_NAMES:
            delattr(renpy, name)
    for name, value in _REAL_TOP_VALUES.items():
        setattr(renpy, name, value)
    for name, values in _REAL_TOP_SET_VALUES.items():
        target = getattr(renpy, name)
        target.clear()
        target.update(values)
    renpy.session.clear()


def _publish_authoritative_interaction_state(
    renpy,
    renderer_frame_presented=False,
):
    auto_action = renpy.store.Preference("auto-forward", "toggle")
    skip_action = renpy.store.Skip()
    context = renpy.game.context()
    main_menu_active = bool(renpy.store.main_menu) or bool(
        getattr(context, "_main_menu", False)
    )
    last_say = getattr(renpy.store, "_last_say_what", None)
    dialogue_active = (
        not main_menu_active
        and not bool(getattr(context, "_menu", False))
        and isinstance(last_say, str)
        and bool(last_say.strip())
    )
    exception_screen_active = (
        renpy.exports.get_screen("_exception") is not None
    )
    focus_module = getattr(renpy.display, "focus", None)
    focus_list = getattr(focus_module, "focus_list", ())
    focusable_screen_active = any(
        getattr(focus, "widget", None) is not None
        for focus in focus_list
    )
    _REAL_NATIVE_PUBLISH_INTERACTION_STATE(
        bool(renpy.exports.is_selected(auto_action)),
        bool(renpy.exports.is_selected(skip_action)),
        main_menu_active,
        dialogue_active,
        main_menu_active and bool(renderer_frame_presented),
        exception_screen_active,
        focusable_screen_active,
    )


def _standard_unread_skip_gate_is_active(renpy, context):
    pass
    if not bool(renpy.config.allow_skipping):
        return False
    if not bool(renpy.store._skipping):
        return False
    if bool(renpy.store.main_menu):
        return False
    if bool(context.seen_current(True)):
        return False
    seen_translation = getattr(renpy.exports, "seen_translation", None)
    identifier = getattr(context, "translate_identifier", None)
    if identifier and callable(seen_translation) and bool(seen_translation(identifier)):
        return False
    return not bool(renpy.game.preferences.skip_unseen)


def _unread_skip_gate_is_overridden():
    return bool(_SESSION_CONFIGURATION_FLAGS & _CONFIGURATION_SKIP_UNSEEN_TEXT)


def _run_skip_with_unread_override(renpy, skip_action):
    pass
    preferences = renpy.game.preferences
    original_skip_unseen = preferences.skip_unseen
    preferences.skip_unseen = True
    try:
        renpy.exports.run(skip_action)
    finally:
        preferences.skip_unseen = original_skip_unseen


def _make_host_quit_exception(renpy):
    pass
    exception = renpy.game.QuitException()
    if hasattr(exception, "relaunch"):
        exception.relaunch = False
    if hasattr(exception, "status"):
        exception.status = 0
    return exception


class _HostFreshRelaunch(BaseException):
    pass

    def __init__(self, first_frame):
        self.first_frame = first_frame


def _host_relaunch_helper_shapes():
    
    
    
    
    
    source = ("import sys\n"
              "import subprocess\n"
              "def relaunch():\n"
              "    '''reference'''\n"
              "    if hasattr(sys, 'renpy_executable'):\n"
              "        subprocess.Popen([sys.renpy_executable] + sys.argv[1:])\n"
              "    else:\n"
              "        subprocess.Popen([sys.executable] + sys.argv)\n")
    compiler = _BASE_BUILTINS["compile"]
    return tuple(next(value for value in compiler(
                        source, "<host relaunch shape>", "exec",
                        dont_inherit=True, optimize=level).co_consts
                      if getattr(value, "co_name", None) == "relaunch")
                 for level in (0, 2))


def _capture_host_relaunch_contract(renpy):
    pass
    bootstrap = _sys.modules.get("renpy.bootstrap")
    original = getattr(bootstrap, "relaunch", None)
    if original is None:
        return None
    if _REAL_CANONICAL_MODULES.get("renpy.bootstrap") is not bootstrap:
        raise RuntimeError("Ren'Py bootstrap module changed identity")
    namespace = vars(bootstrap)
    function = namespace.get("bootstrap")
    code = getattr(function, "__code__", None)
    helper_code = getattr(original, "__code__", None)
    shapes = _host_relaunch_helper_shapes()
    exception = getattr(getattr(renpy, "game", None), "QuitException", None)
    if namespace.get("renpy") is not renpy:
        raise RuntimeError("Ren'Py bootstrap engine alias changed identity")
    if (code is None or helper_code is None or exception is None or
            getattr(function, "__globals__", None) is not namespace or
            getattr(original, "__globals__", None) is not namespace or
            helper_code.co_argcount != 0 or helper_code.co_kwonlyargcount != 0 or
            helper_code.co_flags & 0x0c or  
            helper_code.co_filename != code.co_filename or
            not any(helper_code.co_code == shape.co_code and
                    helper_code.co_names == shape.co_names and
                    helper_code.co_consts[1:] == shape.co_consts[1:]
                    for shape in shapes) or
            helper_code.co_freevars or helper_code.co_cellvars):
        
        
        
        return None
    return (bootstrap, function, code, original, helper_code, exception)


def _validate_host_relaunch_contract(renpy):
    bootstrap, function, code, original, helper_code, exception = (
        _REAL_RELAUNCH_CONTRACT)
    binding = _SESSION_RELAUNCH_BINDING
    active_helper = binding[2] if binding is not None else original
    namespace = vars(bootstrap)
    if (_sys.modules.get("renpy.bootstrap") is not bootstrap or
            _REAL_CANONICAL_MODULES.get("renpy.bootstrap") is not bootstrap or
            namespace.get("renpy") is not renpy or
            namespace.get("bootstrap") is not function or
            getattr(function, "__code__", None) is not code or
            getattr(function, "__globals__", None) is not namespace or
            namespace.get("relaunch") is not active_helper or
            getattr(original, "__code__", None) is not helper_code or
            getattr(original, "__globals__", None) is not namespace or
            getattr(getattr(renpy, "game", None), "QuitException", None) is not exception):
        raise RuntimeError("Ren'Py relaunch bootstrap contract changed")


def _install_host_relaunch(renpy):
    pass





    global _SESSION_RELAUNCH_BINDING
    if _SESSION_RELAUNCH_BINDING is not None:
        raise RuntimeError("Ren'Py host relaunch is already active")
    if _REAL_RELAUNCH_CONTRACT is None:
        return
    _validate_host_relaunch_contract(renpy)
    bootstrap, function, code, original, helper_code, exception = (
        _REAL_RELAUNCH_CONTRACT)
    namespace = vars(bootstrap)

    def relaunch():
        caller = _sys._getframe(1)
        pending = _sys.exc_info()[1]
        if not (caller.f_code is code and caller.f_globals is namespace and
                isinstance(pending, exception) and pending.relaunch):
            return original()
        if (_REAL_STATE != _REAL_ACTIVE or
                _BASE_THREAD_GET_IDENT() != _SESSION_OWNER_THREAD_ID):
            raise RuntimeError("Ren'Py relaunch escaped its session owner")
        _validate_engine_baseline(include_selected_native_modules=False)
        
        
        
        
        raise _HostFreshRelaunch(bool(_SESSION_FIRST_FRAME))

    bootstrap.relaunch = relaunch
    _SESSION_RELAUNCH_BINDING = (bootstrap, original, relaunch)


def _restore_host_relaunch():
    global _SESSION_RELAUNCH_BINDING
    if _SESSION_RELAUNCH_BINDING is not None:
        owner, original, wrapper = _SESSION_RELAUNCH_BINDING
        if getattr(owner, "relaunch", None) is wrapper:
            owner.relaunch = original
    _SESSION_RELAUNCH_BINDING = None


def _install_utter_restart_bridge(renpy):
    pass
















    global _SESSION_UTTER_RESTART_BINDING
    if _SESSION_UTTER_RESTART_BINDING is not None:
        raise RuntimeError("Ren'Py restart bridge is already active")
    bootstrap = _sys.modules.get("renpy.bootstrap")
    function = getattr(bootstrap, "bootstrap", None)
    code = getattr(function, "__code__", None)
    exception = getattr(getattr(renpy, "game", None),
                        "UtterRestartException", None)
    original = _REAL_RELOAD_ALL
    if (code is None or exception is None or not callable(original) or
            vars(renpy).get("reload_all") is not original):
        return
    namespace = vars(bootstrap)

    def reload_all():
        pending = _sys.exc_info()[1]
        frame = _sys._getframe(1)
        
        
        for _ in range(8):
            if frame is None or (frame.f_code is code and
                                 frame.f_globals is namespace):
                break
            frame = frame.f_back
        if frame is None or not isinstance(pending, exception):
            return original()
        if (_REAL_STATE != _REAL_ACTIVE or
                _BASE_THREAD_GET_IDENT() != _SESSION_OWNER_THREAD_ID):
            raise RuntimeError("Ren'Py restart escaped its session owner")
        _unfreeze_session_gc()
        _restore_utter_restart_bridge()
        _unwrap_game_reload_all(renpy)
        _validate_engine_baseline(include_selected_native_modules=False)
        session = getattr(renpy, "session", None)
        if not isinstance(session, dict):
            raise RuntimeError("Ren'Py restart session is not a dict")
        _stash_same_game_session(session)
        raise _HostFreshRelaunch(bool(_SESSION_FIRST_FRAME))

    renpy.reload_all = reload_all
    _SESSION_UTTER_RESTART_BINDING = (renpy, original, reload_all)


def _restore_utter_restart_bridge():
    global _SESSION_UTTER_RESTART_BINDING
    if _SESSION_UTTER_RESTART_BINDING is not None:
        owner, original, wrapper = _SESSION_UTTER_RESTART_BINDING
        if vars(owner).get("reload_all") is wrapper:
            owner.reload_all = original
    _SESSION_UTTER_RESTART_BINDING = None


def _stash_same_game_session(session):
    global _PENDING_SAME_GAME_SESSION
    carry = dict(session)
    
    
    carry.pop("_keep_renderer", None)
    _PENDING_SAME_GAME_SESSION = [carry, False]


def _restore_same_game_session(renpy):
    pass





    global _PENDING_SAME_GAME_SESSION
    pending, _PENDING_SAME_GAME_SESSION = _PENDING_SAME_GAME_SESSION, None
    if pending is None or not pending[1]:
        return
    session = getattr(renpy, "session", None)
    if not isinstance(session, dict):
        raise RuntimeError("Ren'Py restart session is not a dict")
    session.clear()
    session.update(pending[0])


def fresh_relaunch_should_continue():
    pass
    global _PENDING_SAME_GAME_SESSION
    native = _REAL_NATIVE_CONTROL
    if native is None:
        _PENDING_SAME_GAME_SESSION = None
        raise RuntimeError("native Ren'Py controls are unavailable after relaunch")
    pending = native.poll()
    if (type(pending) is not int or pending < 0 or pending & ~_NATIVE_CONTROL_MASK):
        _PENDING_SAME_GAME_SESSION = None
        raise RuntimeError("native Ren'Py controls returned an invalid mask")
    proceed = not bool(pending & _NATIVE_CONTROL_STOP)
    if _PENDING_SAME_GAME_SESSION is not None:
        if proceed:
            _PENDING_SAME_GAME_SESSION[1] = True
        else:
            _PENDING_SAME_GAME_SESSION = None
    return proceed


def _queue_host_rollback(renpy, count):
    pass
    if not count:
        return
    context = renpy.game.context()
    if (bool(getattr(renpy.store, "main_menu", False)) or
            bool(getattr(context, "_menu", False)) or
            not bool(getattr(context, "rollback", False))):
        return
    exports = renpy.exports
    can_rollback = getattr(exports, "can_rollback", None)
    if (not bool(getattr(renpy.config, "rollback_enabled", True)) or
            not bool(getattr(renpy.store, "_rollback", True)) or
            (callable(can_rollback) and not can_rollback())):
        notify = getattr(exports, "notify", None)
        if callable(notify):
            notify("There is no available rollback step here.")
        return
    queue_event = getattr(exports, "queue_event", None)
    if callable(queue_event):
        for unused in range(count):
            queue_event("rollback")
        return
    
    
    pygame = renpy.display.core.pygame
    for unused in range(count):
        pygame.event.post(pygame.event.Event(
            pygame.KEYDOWN, key=pygame.K_PAGEUP, unicode=u"", mod=0))
        pygame.event.post(pygame.event.Event(
            pygame.KEYUP, key=pygame.K_PAGEUP, mod=0))


def _configure_unread_skip_from_controls(renpy, bits, notify):
    global _SESSION_CONFIGURATION_FLAGS
    if _SESSION_CONFIGURATION_FLAGS & _CONFIGURATION_SAFE_MODE:
        return
    if bits & _NATIVE_CONTROL_ENABLE_SKIP_UNREAD:
        _SESSION_CONFIGURATION_FLAGS |= _CONFIGURATION_SKIP_UNSEEN_TEXT
    elif bits & _NATIVE_CONTROL_DISABLE_SKIP_UNREAD:
        _SESSION_CONFIGURATION_FLAGS &= ~_CONFIGURATION_SKIP_UNSEEN_TEXT
        if (renpy.config.skipping == "slow" and
                _standard_unread_skip_gate_is_active(renpy, renpy.game.context())):
            renpy.config.skipping = None
            notify()
            renpy.exports.restart_interaction()


def _bind_unread_skip_gate(renpy, notify, drain):
    pass




    global _SESSION_SKIP_EVENT_BINDING
    owner = getattr(getattr(renpy.display, "behavior", None), "SayBehavior", None)
    original = getattr(owner, "event", None)
    if not callable(original) or _SESSION_SKIP_EVENT_BINDING is not None:
        return
    had_local = "event" in vars(owner)
    original_local = vars(owner).get("event")

    def host_skip_event(behavior, event, *args, **kwargs):
        
        
        drain()
        timed_skip = (renpy.config.skipping == "slow" and
                      event.type == renpy.display.core.TIMEEVENT)
        was_blocked = timed_skip and _standard_unread_skip_gate_is_active(
            renpy, renpy.game.context())
        if timed_skip and _unread_skip_gate_is_overridden():
            preferences = renpy.game.preferences
            previous = preferences.skip_unseen
            preferences.skip_unseen = True
            try:
                return original(behavior, event, *args, **kwargs)
            finally:
                preferences.skip_unseen = previous
        result = original(behavior, event, *args, **kwargs)
        if was_blocked and not renpy.config.skipping:
            notify()
        return result

    owner.event = host_skip_event
    _SESSION_SKIP_EVENT_BINDING = (owner, had_local, original_local, host_skip_event)


def _restore_unread_skip_gate():
    global _SESSION_SKIP_EVENT_BINDING
    if _SESSION_SKIP_EVENT_BINDING is None:
        return
    owner, had_local, original, wrapper = _SESSION_SKIP_EVENT_BINDING
    if vars(owner).get("event") is wrapper:
        if had_local:
            owner.event = original
        else:
            delattr(owner, "event")
    _SESSION_SKIP_EVENT_BINDING = None


def _drain_native_controls(renpy):
    bits = _REAL_NATIVE_CONTROL.poll()
    if not isinstance(bits, int) or bits < 0 or bits & ~_NATIVE_CONTROL_MASK:
        raise RuntimeError("native Ren'Py control returned an invalid action mask")

    if bits & _NATIVE_CONTROL_STOP:
        raise _make_host_quit_exception(renpy)
    if bits & (_NATIVE_CONTROL_ENABLE_SKIP_UNREAD | _NATIVE_CONTROL_DISABLE_SKIP_UNREAD):
        _configure_unread_skip_from_controls(renpy, bits, _REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD)
    _queue_host_rollback(renpy, (bits & _NATIVE_CONTROL_ROLLBACK_COUNT_MASK) >> 4)
    if bits & _NATIVE_CONTROL_BACKLOG:
        
        
        has_screen = getattr(renpy.exports, "has_screen", None)
        show_menu = getattr(renpy.store, "ShowMenu", None)
        if callable(has_screen) and callable(show_menu) and has_screen("history"):
            renpy.exports.run(show_menu("history"))
        else:
            notify = getattr(renpy.exports, "notify", None)
            if callable(notify):
                notify("This game does not provide a history screen.")
    context = renpy.game.context()
    if bits & _NATIVE_CONTROL_AUTO and not bool(getattr(context, "_menu", False)):
        
        
        renpy.exports.run(
            renpy.store.Preference("auto-forward", "toggle")
        )
    if bits & _NATIVE_CONTROL_SKIP:
        
        
        
        skip_action = renpy.store.Skip()
        if bool(renpy.exports.is_sensitive(skip_action)):
            renpy.exports.run(skip_action)
        elif _standard_unread_skip_gate_is_active(renpy, context):
            if _unread_skip_gate_is_overridden():
                _run_skip_with_unread_override(renpy, skip_action)
            else:
                _REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD()


def _install_host_quit_event(renpy):
    pass










    global _SESSION_QUIT_EVENT_OWNER
    global _SESSION_QUIT_EVENT_ORIGINAL
    global _SESSION_QUIT_EVENT_WRAPPER

    if _SESSION_QUIT_EVENT_OWNER is not None:
        raise RuntimeError("Ren'Py host quit event is already active")
    owner = getattr(getattr(renpy, "display", None), "core", None)
    owner = getattr(owner, "Interface", None)
    original = getattr(owner, "quit_event", None)
    if not callable(original):
        raise RuntimeError("Ren'Py quit-event boundary is unavailable")
    owner_namespace = vars(owner)
    original_local = owner_namespace.get("quit_event")
    had_local_definition = "quit_event" in owner_namespace

    def host_quit_event(interface, *args, **kwargs):
        _drain_native_controls(renpy)
        return original(interface, *args, **kwargs)

    owner.quit_event = host_quit_event
    _SESSION_QUIT_EVENT_OWNER = owner
    _SESSION_QUIT_EVENT_ORIGINAL = (
        had_local_definition,
        original_local,
    )
    _SESSION_QUIT_EVENT_WRAPPER = host_quit_event


def _restore_host_quit_event():
    global _SESSION_QUIT_EVENT_OWNER
    global _SESSION_QUIT_EVENT_ORIGINAL
    global _SESSION_QUIT_EVENT_WRAPPER

    owner = _SESSION_QUIT_EVENT_OWNER
    if owner is not None:
        
        
        
        current_local = vars(owner).get("quit_event")
        if current_local is _SESSION_QUIT_EVENT_WRAPPER:
            had_local_definition, original_local = (
                _SESSION_QUIT_EVENT_ORIGINAL)
            if had_local_definition:
                owner.quit_event = original_local
            else:
                delattr(owner, "quit_event")
        
        
    _SESSION_QUIT_EVENT_OWNER = None
    _SESSION_QUIT_EVENT_ORIGINAL = None
    _SESSION_QUIT_EVENT_WRAPPER = None

_ICLOUD_PERSISTENT_DIRECTORY = "persistent-icloud"


def _merge_icloud_persistent(renpy):
    pass








    module = getattr(renpy, "persistent", None)
    savedir = getattr(getattr(renpy, "config", None), "savedir", None)
    load = getattr(module, "load", None)
    merge = getattr(module, "merge", None)
    if not savedir or not callable(load) or not callable(merge):
        return []
    directory = _os.path.join(savedir, _ICLOUD_PERSISTENT_DIRECTORY)
    try:
        names = sorted(_os.listdir(directory))
    except OSError:
        return []
    find_changes = getattr(module, "find_changes", None)
    if callable(find_changes):
        
        find_changes()
    merged = []
    for name in names:
        path = _os.path.join(directory, name)
        if name.startswith(".") or not _os.path.isfile(path):
            continue
        try:
            other = load(path)
        except Exception:
            other = None
        if other is None:
            continue
        merge(other)
        merged.append(path)
    return merged


def _install_icloud_persistent_merge(renpy):
    pass






    global _SESSION_ICLOUD_PERSISTENT_BINDING

    if _SESSION_ICLOUD_PERSISTENT_BINDING is not None:
        raise RuntimeError("Ren'Py iCloud persistent merge is already active")
    module = getattr(renpy, "persistent", None)
    original = getattr(module, "update", None)
    if not callable(original):
        return
    pending = [True]

    def update(force_save=False, *args, **kwargs):
        merged = []
        if pending[0]:
            pending[0] = False
            try:
                merged = _merge_icloud_persistent(renpy)
            except Exception:
                merged = []
        result = original(force_save or bool(merged), *args, **kwargs)
        if (merged and getattr(renpy.config, "save_persistent", True) and
                getattr(module, "should_save_persistent", True)):
            for path in merged:
                try:
                    _os.remove(path)
                except OSError:
                    pass
        return result

    module.update = update
    _SESSION_ICLOUD_PERSISTENT_BINDING = (module, original, update)


def _restore_icloud_persistent_merge():
    global _SESSION_ICLOUD_PERSISTENT_BINDING

    binding = _SESSION_ICLOUD_PERSISTENT_BINDING
    _SESSION_ICLOUD_PERSISTENT_BINDING = None
    if binding is None:
        return
    module, original, wrapper = binding
    
    if vars(module).get("update") is wrapper:
        module.update = original


def _freeze_session_gc():
    global _SESSION_GC_FROZEN
    if _SESSION_GC_FROZEN:
        return
    freeze = getattr(_gc, "freeze", None)
    if not callable(freeze):
        return
    _gc.collect()
    freeze()
    _SESSION_GC_FROZEN = True


def _unfreeze_session_gc():
    global _SESSION_GC_FROZEN
    if not _SESSION_GC_FROZEN:
        return
    _SESSION_GC_FROZEN = False
    unfreeze = getattr(_gc, "unfreeze", None)
    if callable(unfreeze):
        unfreeze()


def _host_interaction_callback():
    global _SESSION_FIRST_INTERACTION

    renpy = _REAL_CANONICAL_MODULES["renpy"]
    try:
        _zs_record_interaction(renpy)
    except Exception:
        pass
    globals().get("_zs_progress_poll", lambda **kw: None)(interaction=True)
    globals().get("_zs_translation_poll", lambda: None)()
    globals().get("_zs_mouse_mode_poll", lambda **kw: None)(interaction=True)
    
    
    
    try:
        _drain_native_controls(renpy)
    except renpy.game.QuitException:
        raise
    except Exception:
        
        
        
        pass
    try:
        _publish_pending_runtime_exception_if_visible(renpy)
    except Exception:
        pass
    try:
        _publish_authoritative_interaction_state(renpy)
    except Exception:
        pass
    if not _SESSION_FIRST_INTERACTION:
        
        try:
            _bind_host_screenshot_key(renpy)
        except Exception:
            pass
        
        
        
        
        
        try:
            _freeze_session_gc()
        except Exception:
            pass
        
        
        _enter_startup_stage(_STARTUP_STAGE_FIRST_INTERACTION)
        _SESSION_FIRST_INTERACTION = True


def _host_periodic_callback():
    renpy = _REAL_CANONICAL_MODULES["renpy"]
    globals().get("_zs_progress_poll", lambda: None)()
    globals().get("_zs_translation_poll", lambda: None)()
    globals().get("_zs_mouse_mode_poll", lambda: None)()

    try:
        _drain_native_controls(renpy)
    except renpy.game.QuitException:
        raise
    except Exception:
        pass
    try:
        
        
        
        
        _publish_pending_runtime_exception_if_visible(renpy)
    except Exception:
        pass
    try:
        _publish_authoritative_interaction_state(renpy)
    except Exception:
        pass
    
    
    globals().get("_zs_variables_poll", lambda: None)()


def _install_renderer_info_startup(renpy):
    pass






    global _SESSION_RENDERER_INFO_BINDINGS
    if _SESSION_RENDERER_INFO_BINDINGS:
        for owner, original, wrapper in _SESSION_RENDERER_INFO_BINDINGS:
            if vars(owner).get("get_renderer_info") is not wrapper:
                raise RuntimeError("Ren'Py renderer info binding identity changed")
        return
    exports = getattr(renpy, "exports", None)
    original = getattr(exports, "get_renderer_info", None)
    if not callable(original):
        
        return
    defining_module = _sys.modules.get(getattr(original, "__module__", None))
    owners = []
    for owner in (defining_module, exports, renpy):
        if (owner is not None and vars(owner).get("get_renderer_info") is original
                and not any(item is owner for item in owners)):
            owners.append(owner)

    def renderer_info(*args, **kwargs):
        if not any(binding[2] is renderer_info
                   for binding in _SESSION_RENDERER_INFO_BINDINGS):
            return original(*args, **kwargs)
        display = renpy.display
        interface = getattr(display, "interface", None)
        if (display.draw is None and interface is not None
                and not renpy.game.context().init_phase):
            interface.start()
        return original(*args, **kwargs)

    
    
    renderer_info.__module__ = original.__module__
    renderer_info.__name__ = original.__name__
    if hasattr(original, "__qualname__"):
        renderer_info.__qualname__ = original.__qualname__
    for owner in owners:
        owner.get_renderer_info = renderer_info
    _SESSION_RENDERER_INFO_BINDINGS = tuple(
        (owner, original, renderer_info) for owner in owners)


def _restore_renderer_info_startup():
    global _SESSION_RENDERER_INFO_BINDINGS
    for owner, original, wrapper in _SESSION_RENDERER_INFO_BINDINGS:
        if vars(owner).get("get_renderer_info") is not wrapper:
            raise RuntimeError("Ren'Py renderer info binding identity changed")
    for owner, original, wrapper in _SESSION_RENDERER_INFO_BINDINGS:
        owner.get_renderer_info = original
    _SESSION_RENDERER_INFO_BINDINGS = ()


def _is_mobile_host(renpy):
    return bool(getattr(renpy, "ios", False) or getattr(renpy, "android", False))


def _install_ios_fullscreen_guard(renpy):
    pass






    global _SESSION_FULLSCREEN_GUARD
    if not _is_mobile_host(renpy):
        return
    callbacks = renpy.config.needs_redraw_callbacks
    if not isinstance(callbacks, list):
        raise RuntimeError("Ren'Py redraw callback registry is not a list")
    if _SESSION_FULLSCREEN_GUARD is not None:
        owner, callback = _SESSION_FULLSCREEN_GUARD
        if owner is callbacks and any(item is callback for item in callbacks):
            return
        raise RuntimeError("Ren'Py fullscreen guard identity changed")
    pygame = _canonical_pygame(renpy)

    def reconcile_fullscreen():
        interface = renpy.game.interface
        preferences = renpy.game.preferences
        if (interface is not None and interface.fullscreen
                and not preferences.fullscreen):
            window = pygame.display.get_window()
            if window is not None and window.get_window_flags() & (
                    pygame.WINDOW_FULLSCREEN | pygame.WINDOW_FULLSCREEN_DESKTOP):
                
                
                preferences.fullscreen = True
        return False

    callbacks.append(reconcile_fullscreen)
    _SESSION_FULLSCREEN_GUARD = (callbacks, reconcile_fullscreen)


def _restore_ios_fullscreen_guard():
    global _SESSION_FULLSCREEN_GUARD
    if _SESSION_FULLSCREEN_GUARD is not None:
        callbacks, callback = _SESSION_FULLSCREEN_GUARD
        callbacks[:] = [item for item in callbacks if item is not callback]
    _SESSION_FULLSCREEN_GUARD = None


def _install_ios_resize_texture_guard(renpy):
    pass





    global _SESSION_RESIZE_TEXTURE_OWNER
    global _SESSION_RESIZE_TEXTURE_ORIGINAL
    global _SESSION_RESIZE_TEXTURE_WRAPPER

    release = _SESSION_EXACT_RELEASE
    if (
        not isinstance(release, str)
        or release.split(".")[:2] != ["8", "4"]
        or not _is_mobile_host(renpy)
    ):
        return

    core = getattr(getattr(renpy, "display", None), "core", None)
    owner = getattr(core, "Interface", None)
    if _SESSION_RESIZE_TEXTURE_OWNER is not None:
        if (
            owner is _SESSION_RESIZE_TEXTURE_OWNER
            and vars(owner).get("kill_textures") is _SESSION_RESIZE_TEXTURE_WRAPPER
        ):
            return
        raise RuntimeError("Ren'Py resize texture guard identity changed")
    original = vars(owner).get("kill_textures") if owner is not None else None
    if not callable(original):
        raise RuntimeError("Ren'Py Interface.kill_textures is unavailable")

    def kill_textures(interface, keep_const_size=False):
        return original(interface, keep_const_size=False)

    owner.kill_textures = kill_textures
    _SESSION_RESIZE_TEXTURE_OWNER = owner
    _SESSION_RESIZE_TEXTURE_ORIGINAL = original
    _SESSION_RESIZE_TEXTURE_WRAPPER = kill_textures


def _restore_ios_resize_texture_guard():
    global _SESSION_RESIZE_TEXTURE_OWNER
    global _SESSION_RESIZE_TEXTURE_ORIGINAL
    global _SESSION_RESIZE_TEXTURE_WRAPPER

    owner = _SESSION_RESIZE_TEXTURE_OWNER
    original = _SESSION_RESIZE_TEXTURE_ORIGINAL
    wrapper = _SESSION_RESIZE_TEXTURE_WRAPPER
    if owner is not None:
        if vars(owner).get("kill_textures") is not wrapper:
            raise RuntimeError("Ren'Py resize texture guard identity changed")
        owner.kill_textures = original
    _SESSION_RESIZE_TEXTURE_OWNER = None
    _SESSION_RESIZE_TEXTURE_ORIGINAL = None
    _SESSION_RESIZE_TEXTURE_WRAPPER = None


def _take_frame_viewport_publisher(native):
    pass
    global _FRAME_VIEWPORT_NATIVE_OWNER
    global _FRAME_VIEWPORT_PUBLISHER

    if not _is_process_native_module("_zs_renpy_native_control", native):
        raise RuntimeError("native Ren'Py viewport publisher is not process-owned")
    if (_FRAME_VIEWPORT_NATIVE_OWNER is not None and
            _FRAME_VIEWPORT_NATIVE_OWNER is not native):
        raise RuntimeError("native Ren'Py viewport module identity changed")
    namespace = vars(native)
    if "_publish_frame_viewport" in namespace:
        publisher = namespace["_publish_frame_viewport"]
        if not callable(publisher):
            raise RuntimeError("native Ren'Py viewport publisher is not callable")
        if (_FRAME_VIEWPORT_PUBLISHER is not None and
                _FRAME_VIEWPORT_PUBLISHER is not publisher):
            raise RuntimeError("native Ren'Py viewport publisher identity changed")
        delattr(native, "_publish_frame_viewport")
        if "_publish_frame_viewport" in vars(native):
            raise RuntimeError("native Ren'Py viewport publisher remained exposed")
        _FRAME_VIEWPORT_PUBLISHER = publisher
    _FRAME_VIEWPORT_NATIVE_OWNER = native
    return _FRAME_VIEWPORT_PUBLISHER


def _renderer_frame_viewport(renpy):
    pass





    renderer = getattr(getattr(renpy, "display", None), "draw", None)
    if renderer is None:
        return None
    missing = object()
    drawable = getattr(renderer, "drawable_size", missing)
    if drawable is missing:
        drawable = getattr(renderer, "physical_size", None)
    if drawable is None or len(drawable) != 2:
        return None
    dw, dh = (float(value) for value in drawable)
    viewport = getattr(renderer, "drawable_viewport", None)
    if viewport is not None:
        if len(viewport) != 4:
            return None
        x, y, width, height = (float(value) for value in viewport)
    else:
        physical = getattr(renderer, "physical_size", None)
        box = getattr(renderer, "physical_box", None)
        if physical is None or box is None:
            return None
        if len(physical) != 2 or len(box) != 4:
            return None
        pw, ph = (float(value) for value in physical)
        if not (0.0 < pw < float("inf") and 0.0 < ph < float("inf")):
            return None
        x, y, width, height = (float(value) for value in box)
        x, width = x * dw / pw, width * dw / pw
        y, height = y * dh / ph, height * dh / ph
    values = (dw, dh, x, y, width, height)
    if not all(-float("inf") < value < float("inf") for value in values):
        return None
    if dw <= 0.0 or dh <= 0.0 or width <= 0.0 or height <= 0.0:
        return None
    
    
    left, top = max(x, 0.0), max(y, 0.0)
    right, bottom = min(x + width, dw), min(y + height, dh)
    if right <= left or bottom <= top:
        return None
    
    
    return (dw, dh, left, top, right - left, bottom - top)


def _install_frame_viewport_probe(renpy, publisher):
    global _SESSION_FRAME_FLIP_BINDING

    if not callable(publisher):
        _restore_frame_viewport_probe()
        return
    try:
        pygame = _canonical_pygame(renpy)
        owner = getattr(pygame, "display", None)
        original = getattr(owner, "flip", None)
    except Exception:
        return
    binding = _SESSION_FRAME_FLIP_BINDING
    if binding is not None and binding[0] is owner and original is binding[2]:
        return
    _restore_frame_viewport_probe()
    if owner is None or not callable(original):
        return

    def flip(*args, **kwargs):
        
        
        binding = _SESSION_FRAME_FLIP_BINDING
        if binding is not None and binding[2] is flip:
            try:
                viewport = _renderer_frame_viewport(renpy)
            except BaseException:
                viewport = None
            try:
                
                
                publisher(*(viewport or (0.0,) * 6))
            except BaseException:
                pass
        return original(*args, **kwargs)

    owner.flip = flip
    _SESSION_FRAME_FLIP_BINDING = (owner, original, flip)


def _restore_frame_viewport_probe():
    global _SESSION_FRAME_FLIP_BINDING

    binding = _SESSION_FRAME_FLIP_BINDING
    _SESSION_FRAME_FLIP_BINDING = None
    if binding is not None:
        owner, original, wrapper = binding
        if getattr(owner, "flip", None) is wrapper:
            owner.flip = original


def _install_frame_pacing_wait(renpy):
    pass






    if not getattr(renpy, "ios", False):
        return
    renderer = getattr(getattr(renpy, "display", None), "draw", None)
    owner = _sys.modules.get(type(renderer).__module__)
    if owner is None or owner in _SESSION_FRAME_WAIT_BINDINGS:
        return
    original = getattr(owner, "time", None)
    if original is not _time:
        return
    pygame = _canonical_pygame(renpy)
    pump = getattr(getattr(pygame, "event", None), "pump", None)
    ticks = getattr(getattr(pygame, "time", None), "get_ticks", None)
    if not callable(pump) or not callable(ticks):
        return
    upstream_sleep = original.sleep
    current_thread = _threading.current_thread
    owner_thread = current_thread().ident
    facade = _types.ModuleType("time")
    vars(facade).update(vars(original))
    active = [True]
    waiting = [False]

    def sleep(seconds):
        
        
        if (not active[0] or waiting[0] or
                current_thread().ident != owner_thread or
                not isinstance(seconds, (int, float)) or
                not 0 < seconds <= 1):
            return upstream_sleep(seconds)
        started = ticks()
        remaining = seconds
        waiting[0] = True
        try:
            while remaining > 0:
                pump()
                
                
                remaining = seconds - ((ticks() - started) & 0xffffffff) / 1000.0
                if remaining > 0:
                    upstream_sleep(min(remaining, 0.001))
        finally:
            waiting[0] = False

    facade.sleep = sleep
    owner.time = facade
    _SESSION_FRAME_WAIT_BINDINGS[owner] = (original, facade, active)


def _restore_frame_pacing_wait():
    for owner, (original, facade, active) in _SESSION_FRAME_WAIT_BINDINGS.items():
        active[0] = False
        if getattr(owner, "time", None) is facade:
            owner.time = original
    _SESSION_FRAME_WAIT_BINDINGS.clear()


def _install_first_draw_probe(renpy):
    global _SESSION_DRAW_SCREEN_OWNER
    global _SESSION_DRAW_SCREEN_ORIGINAL
    global _SESSION_DRAW_SCREEN_WRAPPER

    if _SESSION_DRAW_SCREEN_OWNER is not None:
        raise RuntimeError("Ren'Py first-draw probe is already active")
    core = getattr(getattr(renpy, "display", None), "core", None)
    owner = getattr(core, "Interface", None)
    original = vars(owner).get("draw_screen") if owner is not None else None
    if not callable(original):
        raise RuntimeError("Ren'Py Interface.draw_screen is unavailable")

    diagnostic_draws = [0, 0.0]

    def draw_screen(interface, *args, **kwargs):
        global _SESSION_FIRST_FRAME

        if _SESSION_DRAW_SCREEN_WRAPPER is draw_screen:
            _install_frame_pacing_wait(renpy)
            try:
                _install_frame_viewport_probe(renpy, _FRAME_VIEWPORT_PUBLISHER)
            except Exception:
                pass
        result = original(interface, *args, **kwargs)
        if "draw" in kwargs:
            drew = bool(kwargs["draw"])
        elif len(args) >= 3:
            drew = bool(args[2])
        else:
            drew = False
        if drew:
            diagnostic_draws[0] += 1
            now = _time.time()
            if _SESSION_FIRST_FRAME and now - diagnostic_draws[1] >= 1.0:
                diagnostic_draws[1] = now
                _publish_startup_progress(
                    _STARTUP_STAGE_FIRST_FRAME,
                    diagnostic_draws[0], diagnostic_draws[0],
                    _STARTUP_STAGE_COMPLETED | _STARTUP_FIRST_FRAME,
                )
            try:
                _publish_pending_runtime_exception_if_visible(renpy)
            except Exception:
                pass
            try:
                _publish_authoritative_interaction_state(
                    renpy,
                    renderer_frame_presented=True,
                )
            except Exception:
                pass
        if drew and _SESSION_FIRST_INTERACTION and not _SESSION_FIRST_FRAME:
            _SESSION_FIRST_FRAME = True
            _publish_startup_progress(
                _STARTUP_STAGE_FIRST_FRAME,
                1,
                1,
                _STARTUP_STAGE_COMPLETED | _STARTUP_FIRST_FRAME,
            )
        return result

    owner.draw_screen = draw_screen
    _SESSION_DRAW_SCREEN_OWNER = owner
    _SESSION_DRAW_SCREEN_ORIGINAL = original
    _SESSION_DRAW_SCREEN_WRAPPER = draw_screen
    _install_frame_viewport_probe(renpy, _FRAME_VIEWPORT_PUBLISHER)


def _restore_first_draw_probe():
    global _SESSION_DRAW_SCREEN_OWNER
    global _SESSION_DRAW_SCREEN_ORIGINAL
    global _SESSION_DRAW_SCREEN_WRAPPER

    _restore_frame_pacing_wait()
    _restore_frame_viewport_probe()
    owner = _SESSION_DRAW_SCREEN_OWNER
    original = _SESSION_DRAW_SCREEN_ORIGINAL
    wrapper = _SESSION_DRAW_SCREEN_WRAPPER
    if owner is not None:
        if vars(owner).get("draw_screen") is not wrapper:
            raise RuntimeError("Ren'Py first-draw probe identity changed")
        owner.draw_screen = original
    _SESSION_DRAW_SCREEN_OWNER = None
    _SESSION_DRAW_SCREEN_ORIGINAL = None
    _SESSION_DRAW_SCREEN_WRAPPER = None


def _bind_host_screenshot_key(renpy):
    pass






    keymap = getattr(renpy.config, "keymap", None)
    bindings = keymap.get("screenshot") if isinstance(keymap, dict) else None
    if (not isinstance(bindings, list) or "s" not in bindings
            or "K_s" in bindings or "noshift_K_s" in bindings):
        return
    behavior = renpy.display.behavior
    binding = "K_s"
    try:
        
        
        if behavior.compile_event("noshift_K_s", True) != "(False)":
            binding = "noshift_K_s"
    except Exception:
        pass
    bindings.append(binding)
    clear = getattr(behavior, "clear_keymap_cache", None)
    if callable(clear):
        clear()




_MISPLACED_SCREENSHOT_COMPONENTS = ("apps", "ios", "marketing", "screenshots")


def _settle_screenshot_root(log_root):
    pass






    root = _os.path.join(log_root, "screenshots")
    _os.makedirs(root, exist_ok=True)
    misplaced = _os.path.join(log_root, *_MISPLACED_SCREENSHOT_COMPONENTS)
    if _os.path.isdir(misplaced) and not _os.path.islink(misplaced):
        for name in sorted(_os.listdir(misplaced)):
            source = _os.path.join(misplaced, name)
            if _os.path.islink(source) or not _os.path.isfile(source):
                continue
            stem, extension = _os.path.splitext(name)
            target, suffix = _os.path.join(root, name), 1
            while _os.path.lexists(target):
                target = _os.path.join(root, "%s-%d%s" % (stem, suffix, extension))
                suffix += 1
            try:
                _os.rename(source, target)
            except OSError:
                continue
        directory = misplaced
        for _ in _MISPLACED_SCREENSHOT_COMPONENTS:
            try:
                _os.rmdir(directory)
            except OSError:
                break
            directory = _os.path.dirname(directory)
    pattern = _os.path.join(root, "screenshot%04d.png")
    _os.environ["RENPY_SCREENSHOT_PATTERN"] = pattern
    return pattern


def _screenshot_within_framebuffer(renpy, capture, scale=None, surftree=None):
    pass



















    renderer = getattr(getattr(renpy, "display", None), "draw", None)
    if (
        scale is not None
        and type(renderer).__name__ == "GL2Draw"
        and isinstance(scale, (tuple, list))
        and len(scale) == 2
    ):
        sw, sh = scale
        drawable = getattr(renderer, "drawable_size", None)
        if (
            isinstance(sw, (int, float))
            and isinstance(sh, (int, float))
            and sw > 0
            and sh > 0
            and drawable is not None
            and len(drawable) == 2
            and drawable[0] > 0
            and drawable[1] > 0
        ):
            dw, dh = int(drawable[0]), int(drawable[1])
            req_w = max(int(round(sw * 2.0)), 1)
            req_h = max(int(round(sh * 2.0)), 1)
            st_w = getattr(surftree, "width", None)
            st_h = getattr(surftree, "height", None)
            dpv = getattr(renderer, "draw_per_virt", None)
            new_dpv = None
            if (
                isinstance(st_w, (int, float))
                and isinstance(st_h, (int, float))
                and st_w > 0
                and st_h > 0
            ):
                new_dpv = max(float(req_w) / float(st_w), float(req_h) / float(st_h))
                if isinstance(dpv, (int, float)) and dpv > 0:
                    new_dpv = min(float(dpv), new_dpv)
                tw = max(1, min(dw, int(round(st_w * new_dpv))))
                th = max(1, min(dh, int(round(st_h * new_dpv))))
            else:
                tw = max(1, min(dw, req_w))
                th = max(1, min(dh, req_h))
            if tw * th * 2 < dw * dh:
                saved = []
                updates = [
                    ("drawable_size", (tw, th)),
                    ("drawable_viewport", (0, 0, tw, th)),
                    ("physical_size", (tw, th)),
                    ("physical_box", (0, 0, tw, th)),
                ]
                if hasattr(renderer, "draw_per_phys"):
                    updates.append(("draw_per_phys", 1.0))
                if new_dpv is not None and isinstance(dpv, (int, float)) and dpv > 0:
                    updates.append(("draw_per_virt", new_dpv))
                try:
                    for attr, value in updates:
                        if hasattr(renderer, attr):
                            saved.append((attr, getattr(renderer, attr)))
                            setattr(renderer, attr, value)
                    return capture()
                finally:
                    for attr, old_value in reversed(saved):
                        setattr(renderer, attr, old_value)
    box = getattr(renderer, "physical_box", None)
    size = getattr(renderer, "physical_size", None)
    if box is None or size is None or len(box) != 4 or len(size) != 2:
        return capture()
    x, y, width, height = box
    pwidth, pheight = size
    if x >= 0 and y >= 0 and x + width <= pwidth and y + height <= pheight:
        return capture()
    fit_x, fit_y, fit_width, fit_height = 0, 0, int(pwidth), int(pheight)
    if width > 0 and height > 0:
        
        scale = min(float(pwidth) / width, float(pheight) / height)
        fit_width = min(int(pwidth), int(round(width * scale)))
        fit_height = min(int(pheight), int(round(height * scale)))
        fit_x = (int(pwidth) - fit_width) // 2
        fit_y = (int(pheight) - fit_height) // 2
    viewport = getattr(renderer, "drawable_viewport", None)
    drawable = getattr(renderer, "drawable_size", None)
    renderer.physical_box = (fit_x, fit_y, fit_width, fit_height)
    if viewport is not None and drawable is not None and len(drawable) == 2:
        per_physical = float(drawable[0]) / pwidth
        renderer.drawable_viewport = tuple(
            value * per_physical
            for value in (fit_x, fit_y, fit_width, fit_height))
    try:
        return capture()
    finally:
        renderer.physical_box = box
        if viewport is not None:
            renderer.drawable_viewport = viewport


def _install_preframe_screenshot_guard(renpy):
    pass







    global _SESSION_SCREENSHOT_OWNER
    global _SESSION_SCREENSHOT_ORIGINAL
    global _SESSION_SCREENSHOT_WRAPPER

    if _SESSION_SCREENSHOT_OWNER is not None:
        raise RuntimeError("pre-frame screenshot guard is already active")
    owner = renpy.display.core.Interface
    original = vars(owner).get("take_screenshot")
    if not callable(original):
        return

    pending_bg_scale = [None]

    def take_screenshot(interface, *args, **kwargs):
        namespace = vars(interface)
        if "surftree" not in namespace or namespace["surftree"] is None:
            return None
        scale = args[0] if len(args) >= 1 else kwargs.get("scale")
        background = args[1] if len(args) >= 2 else kwargs.get("background", False)
        if background:
            pending_bg_scale[0] = scale
            try:
                return original(interface, *args, **kwargs)
            finally:
                pending_bg_scale[0] = None
        return _screenshot_within_framebuffer(
            renpy,
            lambda: original(interface, *args, **kwargs),
            scale=scale,
            surftree=namespace["surftree"],
        )

    originals = {"take_screenshot": original}
    wrappers = {"take_screenshot": take_screenshot}
    
    background = vars(owner).get("check_background_screenshot")
    if callable(background):
        def check_background_screenshot(interface, *args, **kwargs):
            return _screenshot_within_framebuffer(
                renpy,
                lambda: background(interface, *args, **kwargs),
                scale=pending_bg_scale[0],
                surftree=vars(interface).get("surftree"),
            )

        originals["check_background_screenshot"] = background
        wrappers["check_background_screenshot"] = check_background_screenshot
    
    
    saved = vars(owner).get("save_screenshot")
    if callable(saved):
        def save_screenshot(interface, *args, **kwargs):
            return _screenshot_within_framebuffer(
                renpy, lambda: saved(interface, *args, **kwargs))

        originals["save_screenshot"] = saved
        wrappers["save_screenshot"] = save_screenshot
    for name, wrapper in wrappers.items():
        setattr(owner, name, wrapper)
    _SESSION_SCREENSHOT_OWNER = owner
    _SESSION_SCREENSHOT_ORIGINAL = originals
    _SESSION_SCREENSHOT_WRAPPER = wrappers


def _restore_preframe_screenshot_guard():
    global _SESSION_SCREENSHOT_OWNER
    global _SESSION_SCREENSHOT_ORIGINAL
    global _SESSION_SCREENSHOT_WRAPPER

    owner = _SESSION_SCREENSHOT_OWNER
    originals = _SESSION_SCREENSHOT_ORIGINAL
    wrappers = _SESSION_SCREENSHOT_WRAPPER
    if owner is not None and originals is not None:
        for name in originals:
            if vars(owner).get(name) is not wrappers[name]:
                raise RuntimeError("pre-frame screenshot guard changed identity")
        for name in originals:
            setattr(owner, name, originals[name])
    _SESSION_SCREENSHOT_OWNER = None
    _SESSION_SCREENSHOT_ORIGINAL = None
    _SESSION_SCREENSHOT_WRAPPER = None


def _capture_native_startup_publisher():
    global _REAL_NATIVE_PUBLISH_STARTUP_PROGRESS

    native_control = _importlib.import_module("_zs_renpy_native_control")
    if not _is_process_native_module("_zs_renpy_native_control", native_control):
        raise RuntimeError("native Ren'Py startup control is not a static builtin")
    native_control_dict = vars(native_control)
    if not isinstance(native_control_dict, dict):
        raise RuntimeError("native Ren'Py startup control has no module dictionary")

    if _REAL_NATIVE_PUBLISH_STARTUP_PROGRESS is None:
        publisher = native_control_dict.get("_publish_startup_progress")
        if not callable(publisher):
            raise RuntimeError("native Ren'Py startup publisher is unavailable")
        try:
            delattr(native_control, "_publish_startup_progress")
        except Exception as exc:
            raise RuntimeError(
                "native Ren'Py startup publisher could not be hidden"
            ) from exc
        if "_publish_startup_progress" in vars(native_control):
            raise RuntimeError("native Ren'Py startup publisher remained game-visible")
        _REAL_NATIVE_PUBLISH_STARTUP_PROGRESS = publisher
    else:
        if _REAL_NATIVE_CONTROL is not None and _REAL_NATIVE_CONTROL is not native_control:
            raise RuntimeError("native Ren'Py startup control identity changed")
        if "_publish_startup_progress" in native_control_dict:
            raise RuntimeError("native Ren'Py startup publisher was re-exposed")
        if not callable(_REAL_NATIVE_PUBLISH_STARTUP_PROGRESS):
            raise RuntimeError("retained native Ren'Py startup publisher is unavailable")


def _publish_startup_progress(stage, completed_units, total_units, flags):
    if not callable(_REAL_NATIVE_PUBLISH_STARTUP_PROGRESS):
        return False
    try:
        _REAL_NATIVE_PUBLISH_STARTUP_PROGRESS(
            stage,
            completed_units,
            total_units,
            flags | _SESSION_STARTUP_MODE,
        )
    except Exception:
        return False
    return True








def _reset_startup_stages():
    global _SESSION_STARTUP_STAGE
    global _SESSION_STARTUP_STAGE_COMPLETE
    global _SESSION_STARTUP_UNITS

    _SESSION_STARTUP_STAGE = 0
    _SESSION_STARTUP_STAGE_COMPLETE = False
    _SESSION_STARTUP_UNITS = (0, 0)


def _startup_stage_is_open(stage):
    pass
    current = _SESSION_STARTUP_STAGE
    return current != 0 and (
        stage > current or
        (stage == current and not _SESSION_STARTUP_STAGE_COMPLETE))


def _publish_startup_stage_completion(total_units):
    global _SESSION_STARTUP_STAGE_COMPLETE
    global _SESSION_STARTUP_UNITS

    completed, total = _SESSION_STARTUP_UNITS
    units = max(1, completed, total, total_units)
    _SESSION_STARTUP_STAGE_COMPLETE = True
    _SESSION_STARTUP_UNITS = (units, units)
    _publish_startup_progress(
        _SESSION_STARTUP_STAGE, units, units, _STARTUP_STAGE_COMPLETED)


def _enter_startup_stage(stage, total_units=0):
    pass
    global _SESSION_STARTUP_STAGE
    global _SESSION_STARTUP_STAGE_COMPLETE
    global _SESSION_STARTUP_UNITS

    current = _SESSION_STARTUP_STAGE
    if stage <= current:
        return False
    if current != 0 and not _SESSION_STARTUP_STAGE_COMPLETE:
        _publish_startup_stage_completion(0)
    for passed in range(max(current + 1, _STARTUP_STAGE_FRAMEWORK), stage):
        _publish_startup_progress(passed, 1, 1, _STARTUP_STAGE_COMPLETED)
    _SESSION_STARTUP_STAGE = stage
    _SESSION_STARTUP_STAGE_COMPLETE = False
    _SESSION_STARTUP_UNITS = (0, total_units)
    _publish_startup_progress(stage, 0, total_units, _STARTUP_STAGE_STARTED)
    return True


def _complete_startup_stage(stage, total_units=0):
    if stage != _SESSION_STARTUP_STAGE or _SESSION_STARTUP_STAGE_COMPLETE:
        return False
    _publish_startup_stage_completion(total_units)
    return True


def _advance_startup_stage(stage, completed_units, total_units):
    pass
    global _SESSION_STARTUP_UNITS

    if (stage != _SESSION_STARTUP_STAGE or
            _SESSION_STARTUP_STAGE_COMPLETE or
            total_units <= 0):
        return False
    published, published_total = _SESSION_STARTUP_UNITS
    completed_units = min(completed_units, total_units - 1)
    
    if completed_units < published or (
            total_units == published_total and
            completed_units * 100 // total_units <=
            published * 100 // total_units):
        return False
    _SESSION_STARTUP_UNITS = (completed_units, total_units)
    _publish_startup_progress(stage, completed_units, total_units, 0)
    return True


def _startup_script_file_count(script):
    namespace = getattr(script, "__dict__", None)
    if not isinstance(namespace, dict):
        return 0
    count = 0
    
    for name in ("script_files", "common_script_files"):
        files = namespace.get(name)
        if isinstance(files, list):
            count += len(files)
    return count


class _StartupInitcode(list):
    pass

    def __iter__(self):
        return _iterate_startup_initcode(self)


def _renew_init_loop_budget():
    pass








    execution = _sys.modules.get("renpy.execution")
    renew = getattr(execution, "not_infinite_loop", None)
    if callable(renew):
        renew(60)


def _iterate_startup_initcode(initcode):
    counting = (
        _startup_stage_is_open(_STARTUP_STAGE_GAME_INITIALIZATION) and
        _enter_startup_stage(
            _STARTUP_STAGE_GAME_INITIALIZATION, len(initcode)))
    index = 0
    
    
    while index < len(initcode):
        _renew_init_loop_budget()
        yield list.__getitem__(initcode, index)
        index += 1
        if counting:
            _advance_startup_stage(
                _STARTUP_STAGE_GAME_INITIALIZATION, index, len(initcode))
    if counting:
        _complete_startup_stage(
            _STARTUP_STAGE_GAME_INITIALIZATION, len(initcode))
        _settle_startup_initcode()
        _enter_startup_stage(_STARTUP_STAGE_ANALYSIS)


def _watch_startup_initcode(script):
    global _SESSION_STARTUP_INITCODE

    namespace = getattr(script, "__dict__", None)
    initcode = namespace.get("initcode") if isinstance(namespace, dict) else None
    if type(initcode) is not list:
        return
    watched = _StartupInitcode(initcode)
    script.initcode = watched
    _SESSION_STARTUP_INITCODE = (script, watched)


def _settle_startup_initcode():
    pass
    global _SESSION_STARTUP_INITCODE

    binding = _SESSION_STARTUP_INITCODE
    _SESSION_STARTUP_INITCODE = None
    if binding is None:
        return
    script, watched = binding
    namespace = getattr(script, "__dict__", None)
    if isinstance(namespace, dict) and namespace.get("initcode") is watched:
        script.initcode = watched[:]


def _install_startup_stage_probe(renpy):
    pass
    global _SESSION_STARTUP_PROBE

    if _SESSION_STARTUP_PROBE is not None:
        raise RuntimeError("Ren'Py startup stage probe is already active")
    owner = getattr(getattr(renpy, "script", None), "Script", None)
    namespace = getattr(owner, "__dict__", {})
    original_load_script = namespace.get("load_script")
    original_load_file = namespace.get("load_appropriate_file")
    if not callable(original_load_script) or not callable(original_load_file):
        
        return
    loading = [None]

    def load_appropriate_file(script, *args, **kwargs):
        result = original_load_file(script, *args, **kwargs)
        units = loading[0]
        if units is not None:
            units[0] += 1
            _advance_startup_stage(_STARTUP_STAGE_SCRIPT, units[0], units[1])
        return result

    def load_script(script, *args, **kwargs):
        
        
        if (loading[0] is not None or
                _SESSION_STARTUP_PROBE is None or
                _SESSION_STARTUP_PROBE[1][2] is not load_script or
                not _startup_stage_is_open(_STARTUP_STAGE_SCRIPT)):
            return original_load_script(script, *args, **kwargs)
        total = _startup_script_file_count(script)
        _enter_startup_stage(_STARTUP_STAGE_SCRIPT, total)
        loading[0] = [0, total]
        try:
            result = original_load_script(script, *args, **kwargs)
        finally:
            loading[0] = None
        _complete_startup_stage(_STARTUP_STAGE_SCRIPT, total)
        _watch_startup_initcode(script)
        
        _enter_startup_stage(_STARTUP_STAGE_PERSISTENT_DATA)
        return result

    owner.load_script = load_script
    owner.load_appropriate_file = load_appropriate_file
    _SESSION_STARTUP_PROBE = (
        owner,
        ("load_script", original_load_script, load_script),
        ("load_appropriate_file", original_load_file, load_appropriate_file),
    )


def _restore_startup_stage_probe():
    global _SESSION_STARTUP_PROBE

    probe = _SESSION_STARTUP_PROBE
    _SESSION_STARTUP_PROBE = None
    _settle_startup_initcode()
    _reset_startup_stages()
    if probe is None:
        return
    owner = probe[0]
    for name, original, wrapper in probe[1:]:
        
        if vars(owner).get(name) is wrapper:
            setattr(owner, name, original)


_RPYC2_HEADER = b"RENPY RPC2"

_MISSING_PICKLED_ATTRIBUTE = (
    _re.compile(r"Can't get attribute '(?P<name>[\w.]+)' on <module '(?P<module>[\w.]+)'"),
    _re.compile(r"module '(?P<module>[\w.]+)' has no attribute '(?P<name>[\w.]+)'"),
)


def _tagged_rpyc_slot(header_data, slot):
    pass












    import struct

    tag = header_data[len(_RPYC2_HEADER):len(_RPYC2_HEADER) + 16]
    if (header_data[:len(_RPYC2_HEADER)] != _RPYC2_HEADER or len(tag) != 16
            or any(byte not in b"0123456789abcdef" for byte in tag)):
        return None
    pos = len(_RPYC2_HEADER) + 16
    while pos + 12 <= len(header_data):
        start, length, header_slot = struct.unpack("III", header_data[pos:pos + 12])
        if header_slot == 0:
            break
        if header_slot == slot:
            return start, length
        pos += 12
    return False


def _install_tagged_rpyc_reader(renpy):
    pass
    global _SESSION_TAGGED_RPYC_READER

    if _SESSION_TAGGED_RPYC_READER is not None:
        raise RuntimeError("Ren'Py tagged rpyc reader is already active")
    owner = getattr(getattr(renpy, "script", None), "Script", None)
    original = getattr(owner, "__dict__", {}).get("read_rpyc_data")
    if not callable(original):
        return

    def read_rpyc_data(script, f, slot):
        import zlib

        position = f.tell()
        entry = _tagged_rpyc_slot(f.read(1024), slot)
        if entry is None:
            f.seek(position)
            return original(script, f, slot)
        if entry is False:
            return None
        start, length = entry
        f.seek(start)
        return zlib.decompress(f.read(length))

    owner.read_rpyc_data = read_rpyc_data
    _SESSION_TAGGED_RPYC_READER = (owner, original, read_rpyc_data)


def _restore_tagged_rpyc_reader():
    global _SESSION_TAGGED_RPYC_READER

    binding = _SESSION_TAGGED_RPYC_READER
    _SESSION_TAGGED_RPYC_READER = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("read_rpyc_data") is wrapper:
        owner.read_rpyc_data = original

def _script_load_failure_reason(renpy, script, compiled, sources, directory, name):
    pass





    try:
        if isinstance(sources, str):
            sources = (sources,)
        if directory is not None and any(
                _os.path.exists(_os.path.join(directory, name + source)) for source in sources):
            return None
        if directory is None:
            stream = renpy.loader.load(name + compiled, tl=False)
        else:
            stream = open(_os.path.join(directory, name + compiled), "rb")
        with stream:
            header = stream.read(len(_RPYC2_HEADER))
            if header != _RPYC2_HEADER:
                
                if len(header) < len(_RPYC2_HEADER) or header[:1] == b"x":
                    return None
                return ("The file is not a Ren'Py compiled script: the game "
                        "ships a modified or protected Ren'Py engine that "
                        "ZScripter cannot run.")
            import struct as _struct
            import zlib as _zlib
            loads = getattr(renpy.script, "loads", None)
            for slot in (2, 1):
                stream.seek(0)
                try:
                    data = script.read_rpyc_data(stream, slot)
                except _zlib.error:
                    
                    
                    
                    stream.seek(len(_RPYC2_HEADER))
                    table = stream.read(1024 - len(_RPYC2_HEADER))
                    pos = 0
                    while pos + 12 <= len(table):
                        h_slot, start, length = _struct.unpack("<III", table[pos:pos + 12])
                        pos += 12
                        if h_slot == 0:
                            break
                        if h_slot == slot and length > 0:
                            stream.seek(start)
                            raw = stream.read(length)
                            if len(raw) == length and raw[:1] != b"x":
                                return ("The compiled script payload is encrypted or "
                                        "modified: the game ships a modified or "
                                        "protected Ren'Py engine that ZScripter "
                                        "cannot run.")
                            break
                    return None
                if not data:
                    continue
                try:
                    loads(data)
                except ModuleNotFoundError as error:
                    missing = error.name or ""
                except AttributeError as error:
                    matches = [pattern.search(str(error)) for pattern in _MISSING_PICKLED_ATTRIBUTE]
                    match = next((match for match in matches if match), None)
                    missing = "%s.%s" % (match.group("module"), match.group("name")) if match else ""
                else:
                    return None
                if missing.split(".")[0] != "renpy":
                    return None
                return ("It needs %s, which Ren'Py %s does not have: the game "
                        "was built with a modified Ren'Py engine that "
                        "ZScripter cannot run." % (missing, renpy.version_only))
    except Exception:
        return None
    return None


def _install_script_load_failure_reasons(renpy):
    pass
    global _SESSION_SCRIPT_LOAD_REASONS

    if _SESSION_SCRIPT_LOAD_REASONS is not None:
        raise RuntimeError("Ren'Py script load reasons are already active")
    owner = getattr(getattr(renpy, "script", None), "Script", None)
    original = getattr(owner, "__dict__", {}).get("load_appropriate_file")
    if not callable(original):
        return

    def load_appropriate_file(script, compiled, source_extensions, dir, fn, *args, **kwargs):
        try:
            return original(script, compiled, source_extensions, dir, fn, *args, **kwargs)
        except Exception as error:
            message = str(error)
            if type(error) is not Exception or not message.startswith("Could not load "):
                raise
            reason = _script_load_failure_reason(
                renpy, script, compiled, source_extensions, dir, fn)
            if reason is None:
                raise
            raise Exception(message + " " + reason) from error

    owner.load_appropriate_file = load_appropriate_file
    _SESSION_SCRIPT_LOAD_REASONS = (owner, original, load_appropriate_file)


def _is_unrpyc_decompiler_stub(entry):
    pass

    if not (isinstance(entry, tuple) and len(entry) == 2):
        return False
    base_dir, rel_path = entry[1], entry[0]
    if not isinstance(rel_path, str):
        return False
    basename = _os.path.basename(rel_path.replace("\\", "/")).lower()
    if basename not in ("un.rpyc", "un.rpymc"):
        return False
    raw = None
    if isinstance(base_dir, str) and base_dir:
        candidate = _os.path.join(base_dir, rel_path)
        try:
            with _BASE_BUILTINS["open"](candidate, "rb") as stream:
                raw = stream.read(131072)
        except Exception:
            raw = None
    if not raw:
        try:
            renpy_mod = _sys.modules.get("renpy")
            loader = getattr(renpy_mod, "loader", None)
            if loader is not None and callable(getattr(loader, "load", None)):
                stream = loader.load(rel_path)
                try:
                    raw = stream.read(131072)
                finally:
                    stream.close()
        except Exception:
            raw = None
    if not raw:
        return False
    payload = raw
    try:
        import struct as _struct
        import zlib as _zlib
        if raw.startswith(b"RENPY RPC2") and len(raw) >= 22:
            _, start, length = _struct.unpack("<III", raw[10:22])
            if 0 < start < len(raw):
                payload = _zlib.decompress(raw[start:start + length])
        else:
            payload = _zlib.decompress(raw)
    except Exception:
        payload = raw
    return (
        b"FakePackage" in payload
        or b"unrpyc" in payload
        or b"decompile_rpyc" in payload
    )


def _shadow_archived_scripts(script):
    pass

    for name in ("script_files", "module_files"):
        files = getattr(script, name, None)
        if not isinstance(files, list):
            continue
        on_disk = set(entry[0] for entry in files
                      if isinstance(entry, tuple) and len(entry) == 2 and entry[1] is not None)
        unrpyc_check = globals().get("_is_unrpyc_decompiler_stub")
        filtered = []
        for entry in files:
            if (on_disk and isinstance(entry, tuple) and len(entry) == 2 and
                    entry[1] is None and entry[0] in on_disk):
                continue
            if unrpyc_check is not None and unrpyc_check(entry):
                continue
            filtered.append(entry)
        files[:] = filtered


def _install_archived_script_shadowing(renpy):
    pass
    global _SESSION_ARCHIVED_SCRIPT_SHADOWING

    if _SESSION_ARCHIVED_SCRIPT_SHADOWING is not None:
        raise RuntimeError("Ren'Py archived script shadowing is already active")
    owner = getattr(getattr(renpy, "script", None), "Script", None)
    original = getattr(owner, "__dict__", {}).get("scan_script_files")
    if not callable(original):
        return

    def scan_script_files(script, *args, **kwargs):
        result = original(script, *args, **kwargs)
        _shadow_archived_scripts(script)
        return result

    owner.scan_script_files = scan_script_files
    _SESSION_ARCHIVED_SCRIPT_SHADOWING = (owner, original, scan_script_files)


def _restore_archived_script_shadowing():
    global _SESSION_ARCHIVED_SCRIPT_SHADOWING

    binding = _SESSION_ARCHIVED_SCRIPT_SHADOWING
    _SESSION_ARCHIVED_SCRIPT_SHADOWING = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("scan_script_files") is wrapper:
        owner.scan_script_files = original


def _restore_pygame_sys_modules_if_mutated():
    pass

    baseline = _REAL_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        return
    canonical = baseline.get("pygame")
    if canonical is None:
        return
    for name in ("pygame_sdl2", "pygame"):
        current = _sys.modules.get(name)
        if current is not None and current is not canonical:
            _sys.modules[name] = canonical


def _sniff_image_extension(header):
    if not header:
        return None
    if len(header) >= 12 and header[:4] == b"RIFF" and header[8:12] == b"WEBP":
        return ".webp"
    if header.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if header.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if header.startswith((b"GIF87a", b"GIF89a")):
        return ".gif"
    if header.startswith(b"BM"):
        return ".bmp"
    if len(header) >= 12 and header[4:8] == b"ftyp" and b"avif" in header[8:16]:
        return ".avif"
    return None


def _install_session_runtime_compat(renpy):
    pass




    global _SESSION_SOCKET_GUARD
    _restore_session_runtime_compat()

    def bind(owner, attr, replacement):
        if owner is None:
            return
        ns = getattr(owner, "__dict__", None)
        had = ns is not None and attr in ns
        original = ns.get(attr) if had else getattr(owner, attr, None)
        setattr(owner, attr, replacement)
        _SESSION_RUNTIME_COMPAT_BINDINGS.append((owner, attr, had, original, replacement))

    
    
    try:
        linecache = _importlib.import_module("linecache")
        orig_getline = getattr(linecache, "getline", None)
        if callable(orig_getline):
            def safe_getline(filename, lineno, module_globals=None):
                if isinstance(filename, str):
                    lower = filename.lower()
                    if lower.endswith((".rpyc", ".rpymc", ".pyc", ".pyo", ".rpa")):
                        return ""
                line = orig_getline(filename, lineno, module_globals)
                if isinstance(line, str) and "\x00" in line:
                    return ""
                return line
            bind(linecache, "getline", safe_getline)
    except Exception:
        pass

    
    
    try:
        prefs_mod = getattr(renpy, "preferences", None)
        prefs_cls = getattr(prefs_mod, "Preferences", None)
        orig_check = getattr(prefs_cls, "check", None)
        if callable(orig_check):
            def safe_preferences_check(self, *args, **kwargs):
                defaults = getattr(prefs_mod, "default_preferences", None)
                state = getattr(self, "__dict__", {})
                for key, val in tuple(state.items()):
                    if (isinstance(val, tuple) and len(val) == 2 and
                            isinstance(val[0], int) and not isinstance(val[0], bool) and
                            isinstance(val[1], int) and not isinstance(val[1], bool) and
                            val[0] >= 0 and val[1] >= 0):
                        expected = getattr(defaults, key, None) if defaults is not None else None
                        if isinstance(expected, (int, float)) or key in (
                                "afm_time", "text_cps", "cps", "afm_after_click",
                                "voice_sustain", "fade_music"):
                            try:
                                setattr(self, key, float(f"{val[0]}.{val[1]}"))
                            except Exception:
                                pass
                return orig_check(self, *args, **kwargs)
            bind(prefs_cls, "check", safe_preferences_check)
    except Exception:
        pass

    
    try:
        store = getattr(renpy, "store", None)
        if store is not None and not hasattr(store, "_history_list"):
            store._history_list = []
        after_load = getattr(getattr(renpy, "config", None), "after_load_callbacks", None)
        if isinstance(after_load, list):
            def ensure_history_list():
                s = getattr(renpy, "store", None)
                if s is not None and not hasattr(s, "_history_list"):
                    s._history_list = []
            after_load.append(ensure_history_list)
            _SESSION_RUNTIME_COMPAT_CALLBACKS.append((after_load, ensure_history_list))
    except Exception:
        pass

    
    try:
        slparser = getattr(getattr(renpy, "sl2", None), "slparser", None)
        keyword_cls = getattr(slparser, "Keyword", None)
        all_statements = getattr(slparser, "all_statements", None)
        text_cls = getattr(getattr(getattr(renpy, "text", None), "text", None), "Text", None)
        if keyword_cls is not None and isinstance(all_statements, (list, tuple)):
            for parser in all_statements:
                if getattr(parser, "name", None) == "text":
                    kw_map = getattr(parser, "keyword", None)
                    if isinstance(kw_map, dict) and "safe" not in kw_map:
                        kw = keyword_cls("safe")
                        kw_map["safe"] = kw
                        _SESSION_RUNTIME_COMPAT_CALLBACKS.append((kw_map, ("__dict_key__", "safe", kw)))
                        orig_init = getattr(text_cls, "__init__", None)
                        if callable(orig_init):
                            def compat_text_init(self, *args, **kwargs):
                                kwargs.pop("safe", None)
                                return orig_init(self, *args, **kwargs)
                            bind(text_cls, "__init__", compat_text_init)
                    break
    except Exception:
        pass

    
    
    try:
        for mod_name in ("rollback", "python"):
            rb_cls = getattr(getattr(renpy, mod_name, None), "RollbackLog", None)
            orig_get_roots = getattr(rb_cls, "get_roots", None)
            if callable(orig_get_roots):
                def make_safe_get_roots(fn):
                    def safe_get_roots(self, *args, **kwargs):
                        roots = fn(self, *args, **kwargs)
                        if isinstance(roots, dict):
                            drop = [k for k, v in roots.items() if type(v).__name__ == "PyCapsule"]
                            for k in drop:
                                roots.pop(k, None)
                        return roots
                    return safe_get_roots
                bind(rb_cls, "get_roots", make_safe_get_roots(orig_get_roots))
    except Exception:
        pass

    
    
    try:
        pgrender = getattr(getattr(renpy, "display", None), "pgrender", None)
        orig_load_image = getattr(pgrender, "load_image", None)
        if callable(orig_load_image):
            def safe_load_image(f, filename, *args, **kwargs):
                try:
                    return orig_load_image(f, filename, *args, **kwargs)
                except Exception as exc:
                    if "Unsupported image format" not in str(exc):
                        raise
                    if not hasattr(f, "seek") or not hasattr(f, "read"):
                        raise
                    try:
                        f.seek(0)
                        header = f.read(16)
                        f.seek(0)
                    except Exception:
                        raise exc
                    ext = _sniff_image_extension(header)
                    if not ext:
                        raise
                    stem = _os.path.splitext(str(filename))[0] if filename else "image"
                    return orig_load_image(f, stem + ext, *args, **kwargs)
            bind(pgrender, "load_image", safe_load_image)
    except Exception:
        pass

    
    
    try:
        if "ccmath" not in _sys.modules:
            spec = None
            try:
                spec = _importlib.util.find_spec("ccmath")
            except Exception:
                spec = None
            if spec is None:
                import math as _math
                try:
                    import cmath as _cmath
                except Exception:
                    _cmath = None
                pkg = _types.ModuleType("ccmath")
                pkg.__path__ = []
                sub = _types.ModuleType("ccmath.ccmath")
                if _cmath is not None:
                    for attr in dir(_cmath):
                        if not attr.startswith("__"):
                            setattr(sub, attr, getattr(_cmath, attr))
                else:
                    sub.polar = lambda z: (abs(z), _math.atan2(getattr(z, "imag", 0.0), getattr(z, "real", z)))
                    sub.rect = lambda r, phi: complex(r * _math.cos(phi), r * _math.sin(phi))
                    sub.phase = lambda z: _math.atan2(getattr(z, "imag", 0.0), getattr(z, "real", z))
                    sub.pi = _math.pi
                    sub.e = _math.e
                pkg.ccmath = sub
                _sys.modules["ccmath"] = pkg
                _sys.modules["ccmath.ccmath"] = sub
                _SESSION_RUNTIME_COMPAT_MODULES.extend((("ccmath", pkg), ("ccmath.ccmath", sub)))
    except Exception:
        pass

    
    
    try:
        import socket as _socket
        import weakref as _weakref
        prev_default = _socket.getdefaulttimeout()
        tracked_sockets = _weakref.WeakSet()
        sock_cls = _socket.socket
        orig_sock_init = sock_cls.__init__
        orig_settimeout = sock_cls.settimeout

        def bounded_sock_init(self, *args, **kwargs):
            orig_sock_init(self, *args, **kwargs)
            try:
                tracked_sockets.add(self)
                if self.gettimeout() is None:
                    orig_settimeout(self, _SESSION_SOCKET_TIMEOUT_SECONDS)
            except Exception:
                pass

        def bounded_settimeout(self, value):
            if value is None:
                value = _SESSION_SOCKET_TIMEOUT_SECONDS
            return orig_settimeout(self, value)

        _socket.setdefaulttimeout(_SESSION_SOCKET_TIMEOUT_SECONDS)
        sock_cls.__init__ = bounded_sock_init
        sock_cls.settimeout = bounded_settimeout
        _SESSION_SOCKET_GUARD = (_socket, prev_default, sock_cls, orig_sock_init, bounded_sock_init, orig_settimeout, bounded_settimeout, tracked_sockets)
    except Exception:
        _SESSION_SOCKET_GUARD = None

    
    
    
    try:
        build_styles_cbs = getattr(getattr(renpy, "config", None), "build_styles_callbacks", None)
        if isinstance(build_styles_cbs, list):
            def ensure_image_error_style():
                style_mod = getattr(renpy, "style", None)
                if style_mod is None:
                    return
                styles_map = getattr(style_mod, "styles", None)
                if isinstance(styles_map, dict) and (
                    ("_image_error",) in styles_map or "_image_error" in styles_map
                ):
                    return
                parent = "_default"
                if isinstance(styles_map, dict) and not (
                    ("_default",) in styles_map or "_default" in styles_map
                ):
                    parent = "default"
                created = None
                get_or_create = getattr(style_mod, "get_or_create_style", None)
                if callable(get_or_create):
                    created = get_or_create("_image_error")
                    if created is not None and callable(getattr(created, "set_parent", None)):
                        try:
                            created.set_parent(parent)
                        except Exception:
                            pass
                else:
                    style_cls = getattr(style_mod, "Style", None)
                    if callable(style_cls) and isinstance(styles_map, dict):
                        created = style_cls(parent, name=("_image_error",))
                        styles_map[("_image_error",)] = created
                if created is not None:
                    try:
                        created.xalign = 0.5
                        created.yalign = 0.0
                        created.color = "#fcc"
                        created.outlines = [(1, "#000", 0, 0)]
                        gui_ns = getattr(getattr(renpy, "store", None), "gui", None)
                        scale_fn = getattr(gui_ns, "_scale", None)
                        created.size = scale_fn(20) if callable(scale_fn) else 20
                    except Exception:
                        pass

            build_styles_cbs.append(ensure_image_error_style)
            _SESSION_RUNTIME_COMPAT_CALLBACKS.append((build_styles_cbs, ensure_image_error_style))
    except Exception:
        pass

    
    
    
    try:
        compat_pickle = getattr(getattr(renpy, "compat", None), "pickle", None)
        unpickler_cls = getattr(compat_pickle, "Unpickler", None)
        orig_find_class = getattr(unpickler_cls, "find_class", None)
        if callable(orig_find_class):
            pyexpr_proxies = {}

            def compat_find_class(self, module, name):
                if module == "renpy.display.ime":
                    ime_loaded = _sys.modules.get("renpy.display.ime")
                    if ime_loaded is not None and hasattr(ime_loaded, name):
                        return getattr(ime_loaded, name)
                cls = orig_find_class(self, module, name)
                if name == "PyExpr" and module in ("renpy.astsupport", "renpy.ast") and isinstance(cls, type):
                    compat_pyexpr = pyexpr_proxies.get(cls)
                    if compat_pyexpr is None:
                        def _compat_new(_sub, *args):
                            if len(args) >= 4:
                                py_val = args[3]
                                if (isinstance(py_val, int) and not isinstance(py_val, bool) and
                                        py_val not in (2, 3) and (py_val & 0x7f) in (2, 3)):
                                    args = args[:3] + (py_val & 0x7f,) + args[4:]
                            return cls.__new__(cls, *args)

                        compat_pyexpr = type("PyExpr", (object,), {"__new__": _compat_new})
                        pyexpr_proxies[cls] = compat_pyexpr
                    return compat_pyexpr
                return cls
            bind(unpickler_cls, "find_class", compat_find_class)
    except Exception:
        pass

    
    
    
    try:
        display_mod = getattr(renpy, "display", None)
        if display_mod is not None and getattr(display_mod, "ime", None) is None and "renpy.display.ime" not in _sys.modules:
            ime_spec = None
            try:
                ime_spec = _importlib.util.find_spec("renpy.display.ime")
            except Exception:
                ime_spec = None
            if ime_spec is None:
                layout_mod = getattr(display_mod, "layout", None)
                container_cls = getattr(layout_mod, "Container", None)
                base_cls = container_cls if isinstance(container_cls, type) else object
                ime_mod = _types.ModuleType("renpy.display.ime")

                class IMECandidatesPlacer(base_cls):
                    def __init__(self, *args, **kwargs):
                        if base_cls is not object:
                            super(IMECandidatesPlacer, self).__init__(*args, **kwargs)

                    def render(self, width, height, st, at):
                        render_mod = getattr(getattr(renpy, "display", None), "render", None)
                        render_cls = getattr(render_mod, "Render", None)
                        self.offsets = []
                        if callable(render_cls):
                            return render_cls(width, height)
                        return None

                IMECandidatesPlacer.__module__ = "renpy.display.ime"
                ime_mod.IMECandidatesPlacer = IMECandidatesPlacer
                ime_mod.get_candidates = lambda: None
                _sys.modules["renpy.display.ime"] = ime_mod
                _SESSION_RUNTIME_COMPAT_MODULES.append(("renpy.display.ime", ime_mod))
                bind(display_mod, "ime", ime_mod)

                slparser = getattr(getattr(renpy, "sl2", None), "slparser", None)
                reg_sl = getattr(slparser, "register_sl_displayable", None)
                all_stmts = getattr(slparser, "all_statements", None)
                has_placer = isinstance(all_stmts, (list, tuple)) and any(
                    getattr(p, "name", None) == "_ime_candidates_placer" for p in all_stmts
                )
                if callable(reg_sl) and not has_placer:
                    placer_parser = reg_sl(
                        "_ime_candidates_placer",
                        IMECandidatesPlacer,
                        "default",
                        1,
                    )
                    _SESSION_RUNTIME_COMPAT_CALLBACKS.append(
                        (slparser, ("__sl_displayable__", "_ime_candidates_placer", placer_parser))
                    )
    except Exception:
        pass

    
    
    try:
        import inspect as _inspect
        statements_mod = getattr(renpy, "statements", None)
        orig_register = getattr(statements_mod, "register", None)
        if callable(orig_register):
            sig = _inspect.signature(orig_register)
            params = sig.parameters
            accepts_strict = (
                "strict_expression" in params
                or any(p.kind == _inspect.Parameter.VAR_KEYWORD for p in params.values())
            )
            if not accepts_strict:
                def compat_register(*args, **kwargs):
                    kwargs.pop("strict_expression", None)
                    return orig_register(*args, **kwargs)
                bind(statements_mod, "register", compat_register)
                exports_mod = getattr(renpy, "exports", None)
                if getattr(exports_mod, "register_statement", None) is orig_register:
                    bind(exports_mod, "register_statement", compat_register)
                if getattr(renpy, "register_statement", None) is orig_register:
                    bind(renpy, "register_statement", compat_register)
    except Exception:
        pass

    
    
    try:
        behavior_mod = getattr(getattr(renpy, "display", None), "behavior", None)
        if behavior_mod is not None and not hasattr(behavior_mod, "get_mouse"):
            def _compat_get_mouse(action):
                if isinstance(action, (list, tuple)):
                    for item in action:
                        rv = _compat_get_mouse(item)
                        if rv is not None:
                            return rv
                    return None
                func = getattr(action, "get_mouse", None)
                return func() if callable(func) else None
            bind(behavior_mod, "get_mouse", _compat_get_mouse)

        exports_mod = getattr(renpy, "exports", None)
        if exports_mod is not None and not hasattr(exports_mod, "can_warp_say"):
            def _compat_can_warp_say(who):
                store_mod = getattr(renpy, "store", None)
                if who is None:
                    who = getattr(store_mod, "narrator", None)
                elif isinstance(who, str):
                    who = getattr(store_mod, "say", None)
                return bool(getattr(who, "warp", False))
            bind(exports_mod, "can_warp_say", _compat_can_warp_say)
            if not hasattr(renpy, "can_warp_say"):
                bind(renpy, "can_warp_say", _compat_can_warp_say)

        if not hasattr(renpy, "is_warping"):
            def _compat_is_warping():
                return bool(getattr(getattr(renpy, "warp", None), "warping", False))
            bind(renpy, "is_warping", _compat_is_warping)
            if exports_mod is not None and not hasattr(exports_mod, "is_warping"):
                bind(exports_mod, "is_warping", _compat_is_warping)

        if not hasattr(renpy, "get_rollback_identifier"):
            def _compat_get_rollback_identifier():
                game_mod = getattr(renpy, "game", None)
                if game_mod is None:
                    return None
                ctx_fn = getattr(game_mod, "context", None)
                if callable(ctx_fn) and not getattr(ctx_fn(), "rollback", False):
                    return None
                if getattr(getattr(renpy, "warp", None), "warping", False):
                    return None
                current = getattr(getattr(game_mod, "log", None), "current", None)
                return getattr(current, "identifier", None) if current is not None else None
            bind(renpy, "get_rollback_identifier", _compat_get_rollback_identifier)
            if exports_mod is not None and not hasattr(exports_mod, "get_rollback_identifier"):
                bind(exports_mod, "get_rollback_identifier", _compat_get_rollback_identifier)
    except Exception:
        pass

    
    
    try:
        gl2_mod = getattr(renpy, "gl2", None)
        sc_mod = getattr(gl2_mod, "gl2shadercache", None)
        sp_cls = getattr(sc_mod, "ShaderPart", None)
        orig_sp_init = getattr(sp_cls, "__init__", None)
        if (sc_mod is not None and callable(orig_sp_init) and
                not hasattr(sc_mod, "get_uniform_defaults")):
            def compat_shader_part_init(self, name, *args, **kwargs):
                defaults = {}
                filtered = {}
                for k, v in kwargs.items():
                    if isinstance(k, str) and k.startswith("default_"):
                        defaults[k[8:]] = v
                    else:
                        filtered[k] = v
                orig_sp_init(self, name, *args, **filtered)
                expand = getattr(self, "expand_name", None)
                resolved = {}
                for k, v in defaults.items():
                    key = expand(k) if callable(expand) else k
                    resolved[key] = v
                self.uniform_defaults = resolved

            def compat_get_uniform_defaults(partnames):
                shader_parts = getattr(sc_mod, "shader_part", None) or {}
                rv = {}
                for pname in partnames:
                    part = shader_parts.get(pname)
                    ud = getattr(part, "uniform_defaults", None)
                    if isinstance(ud, dict):
                        for k, v in ud.items():
                            if k not in rv:
                                rv[k] = v
                return rv

            bind(sp_cls, "__init__", compat_shader_part_init)
            bind(sc_mod, "get_uniform_defaults", compat_get_uniform_defaults)
    except Exception:
        pass

    
    
    try:
        config_mod = getattr(renpy, "config", None)
        ver_tuple = getattr(renpy, "version_tuple", None)
        is_86_plus = ver_tuple is None or tuple(ver_tuple[:2]) >= (8, 6)
        if config_mod is not None and is_86_plus:
            compat_config_defaults = (
                ("add_to_special_directories", True),
                ("audio_directories", ["audio"]),
                ("auto_image_alt", False),
                ("auto_screenreader_voicing", True),
                ("blur_virtual_pixels", True),
                ("font_memory_buffer_size", 2 * 1024 * 1024),
                ("gl_program_cache", False),
                ("image_directories", ["images"]),
                ("init_exception_ignore", False),
                ("live2d_mask_clipping", True),
                ("live2d_pose", True),
                ("minimum_prediction_time_ns", 1000000),
                ("persist_after_tests", False),
            )
            for cfg_name, cfg_default in compat_config_defaults:
                if not hasattr(config_mod, cfg_name):
                    val = list(cfg_default) if isinstance(cfg_default, list) else cfg_default
                    bind(config_mod, cfg_name, val)
    except Exception:
        pass


def _abort_session_sockets():
    guard = _SESSION_SOCKET_GUARD
    if guard is None:
        return
    tracked = guard[7]
    for sock in tuple(tracked):
        try:
            sock.close()
        except Exception:
            pass


def _restore_session_runtime_compat():
    global _SESSION_SOCKET_GUARD

    guard = _SESSION_SOCKET_GUARD
    _SESSION_SOCKET_GUARD = None
    if guard is not None:
        _socket, prev_default, sock_cls, orig_init, wrapped_init, orig_settimeout, wrapped_settimeout, tracked = guard
        for sock in tuple(tracked):
            try:
                sock.close()
            except Exception:
                pass
        try:
            if getattr(sock_cls, "__init__", None) is wrapped_init:
                sock_cls.__init__ = orig_init
            if getattr(sock_cls, "settimeout", None) is wrapped_settimeout:
                sock_cls.settimeout = orig_settimeout
            _socket.setdefaulttimeout(prev_default)
        except Exception:
            pass

    for container, item in reversed(_SESSION_RUNTIME_COMPAT_CALLBACKS):
        try:
            if isinstance(item, tuple) and len(item) == 3 and item[0] == "__dict_key__":
                if container.get(item[1]) is item[2]:
                    container.pop(item[1], None)
            elif isinstance(item, tuple) and len(item) == 3 and item[0] == "__sl_displayable__":
                stmt_name, parser_obj = item[1], item[2]
                for list_attr in ("all_statements", "all_child_statements"):
                    seq = getattr(container, list_attr, None)
                    if isinstance(seq, list):
                        seq[:] = [p for p in seq if p is not parser_obj]
                cbs = getattr(container, "childbearing_statements", None)
                if isinstance(cbs, set):
                    try:
                        cbs.discard(parser_obj)
                    except TypeError:
                        pass
                elif isinstance(cbs, list):
                    cbs[:] = [p for p in cbs if p is not parser_obj]
                if isinstance(cbs, (set, list)):
                    for parent_p in tuple(cbs):
                        children_map = getattr(parent_p, "children", None)
                        if isinstance(children_map, dict) and children_map.get(stmt_name) is parser_obj:
                            children_map.pop(stmt_name, None)
                sp = getattr(container, "screen_parser", None)
                sp_children = getattr(sp, "children", None)
                if isinstance(sp_children, dict) and sp_children.get(stmt_name) is parser_obj:
                    sp_children.pop(stmt_name, None)
            elif isinstance(container, list):
                container[:] = [cb for cb in container if cb is not item]
        except Exception:
            pass
    _SESSION_RUNTIME_COMPAT_CALLBACKS[:] = []

    for mod_name, mod_obj in reversed(_SESSION_RUNTIME_COMPAT_MODULES):
        if _sys.modules.get(mod_name) is mod_obj:
            _sys.modules.pop(mod_name, None)
    _SESSION_RUNTIME_COMPAT_MODULES[:] = []

    for owner, attr, had, original, replacement in reversed(_SESSION_RUNTIME_COMPAT_BINDINGS):
        try:
            ns = getattr(owner, "__dict__", None)
            if ns is not None and ns.get(attr) is replacement:
                if had:
                    setattr(owner, attr, original)
                else:
                    delattr(owner, attr)
        except Exception:
            pass
    _SESSION_RUNTIME_COMPAT_BINDINGS[:] = []


def _install_session_thread_guards():
    pass


    global _SESSION_TEARDOWN_ACTIVE
    _restore_session_thread_guards()
    _SESSION_TEARDOWN_ACTIVE = False
    slice_sec = 0.15

    orig_sleep = _time.sleep
    def interruptible_sleep(seconds):
        ident = _BASE_THREAD_GET_IDENT()
        if ident == _SESSION_OWNER_THREAD_ID or ident in _BASE_THREAD_IDS:
            return orig_sleep(seconds)
        if _SESSION_TEARDOWN_ACTIVE:
            raise SystemExit(0)
        try:
            remaining = float(seconds)
        except Exception:
            return orig_sleep(seconds)
        if remaining <= slice_sec:
            res = orig_sleep(remaining)
            if _SESSION_TEARDOWN_ACTIVE:
                raise SystemExit(0)
            return res
        deadline = _BASE_MONOTONIC() + remaining
        while True:
            if _SESSION_TEARDOWN_ACTIVE:
                raise SystemExit(0)
            left = deadline - _BASE_MONOTONIC()
            if left <= 0:
                return None
            orig_sleep(min(slice_sec, left))
    _time.sleep = interruptible_sleep
    _SESSION_THREAD_GUARD_BINDINGS.append((_time, "sleep", orig_sleep, interruptible_sleep))

    cond_cls = _threading.Condition
    orig_cond_wait = cond_cls.wait
    def interruptible_cond_wait(self, timeout=None):
        ident = _BASE_THREAD_GET_IDENT()
        if ident == _SESSION_OWNER_THREAD_ID or ident in _BASE_THREAD_IDS:
            return orig_cond_wait(self, timeout)
        if _SESSION_TEARDOWN_ACTIVE:
            raise SystemExit(0)
        deadline = None if timeout is None else (_BASE_MONOTONIC() + float(timeout))
        while True:
            if _SESSION_TEARDOWN_ACTIVE:
                raise SystemExit(0)
            if deadline is None:
                step = slice_sec
            else:
                left = deadline - _BASE_MONOTONIC()
                if left <= 0:
                    return False
                step = min(slice_sec, left)
            if orig_cond_wait(self, step):
                return True
    cond_cls.wait = interruptible_cond_wait
    _SESSION_THREAD_GUARD_BINDINGS.append((cond_cls, "wait", orig_cond_wait, interruptible_cond_wait))

    event_cls = _threading.Event
    orig_event_wait = event_cls.wait
    def interruptible_event_wait(self, timeout=None):
        ident = _BASE_THREAD_GET_IDENT()
        if ident == _SESSION_OWNER_THREAD_ID or ident in _BASE_THREAD_IDS:
            return orig_event_wait(self, timeout)
        if _SESSION_TEARDOWN_ACTIVE:
            raise SystemExit(0)
        deadline = None if timeout is None else (_BASE_MONOTONIC() + float(timeout))
        while True:
            if _SESSION_TEARDOWN_ACTIVE:
                raise SystemExit(0)
            if deadline is None:
                step = slice_sec
            else:
                left = deadline - _BASE_MONOTONIC()
                if left <= 0:
                    return self.is_set()
                step = min(slice_sec, left)
            if orig_event_wait(self, step):
                return True
    event_cls.wait = interruptible_event_wait
    _SESSION_THREAD_GUARD_BINDINGS.append((event_cls, "wait", orig_event_wait, interruptible_event_wait))


def _wake_session_threads_for_teardown():
    global _SESSION_TEARDOWN_ACTIVE
    _SESSION_TEARDOWN_ACTIVE = True
    _abort_session_sockets()
    try:
        cf_thread = _sys.modules.get("concurrent.futures.thread")
        queues = getattr(cf_thread, "_threads_queues", None)
        if queues is not None:
            for q in tuple(queues.values()):
                try:
                    q.put(None)
                except Exception:
                    pass
    except Exception:
        pass
    try:
        renpy_mod = _sys.modules.get("renpy")
        loader = getattr(renpy_mod, "loader", None)
        if loader is not None and hasattr(loader, "auto_quit_flag"):
            loader.auto_quit_flag = True
    except Exception:
        pass


def _restore_session_thread_guards():
    global _SESSION_TEARDOWN_ACTIVE
    _SESSION_TEARDOWN_ACTIVE = False
    for owner, attr, original, wrapped in reversed(_SESSION_THREAD_GUARD_BINDINGS):
        try:
            if getattr(owner, attr, None) is wrapped:
                setattr(owner, attr, original)
        except Exception:
            pass
    _SESSION_THREAD_GUARD_BINDINGS[:] = []


def _restore_script_load_failure_reasons():
    global _SESSION_SCRIPT_LOAD_REASONS

    binding = _SESSION_SCRIPT_LOAD_REASONS
    _SESSION_SCRIPT_LOAD_REASONS = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("load_appropriate_file") is wrapper:
        owner.load_appropriate_file = original


def _foreign_save_reason(renpy, error):
    pass







    if isinstance(error, ModuleNotFoundError):
        missing = error.name or ""
    elif isinstance(error, AttributeError):
        matches = [pattern.search(str(error)) for pattern in _MISSING_PICKLED_ATTRIBUTE]
        match = next((match for match in matches if match), None)
        if match is None:
            return None
        missing = "%s.%s" % (match.group("module"), match.group("name"))
    else:
        return None
    if not missing:
        return None
    if missing.split(".")[0] == "renpy":
        made_by = "another version of Ren'Py than this game's Ren'Py %s" % renpy.version_only
    else:
        made_by = "another version of the game"
    return ("This save cannot be loaded: it needs %s, which this game does not have. "
            "It was made by %s, for example by a newer release of the game or "
            "in another copy whose saves were imported. Load it in the version "
            "that made it, or start a new game." % (missing, made_by))


def _install_foreign_save_reasons(renpy):
    pass
    global _SESSION_FOREIGN_SAVE_REASONS

    if _SESSION_FOREIGN_SAVE_REASONS is not None:
        raise RuntimeError("Ren'Py foreign save reasons are already active")
    owner = getattr(renpy, "loadsave", None)
    original = getattr(owner, "loads", None)
    if not callable(original):
        return

    def loads(data, *args, **kwargs):
        try:
            return original(data, *args, **kwargs)
        except (ModuleNotFoundError, AttributeError) as error:
            reason = _foreign_save_reason(renpy, error)
            if reason is None:
                raise
            raise Exception(reason) from error

    owner.loads = loads
    _SESSION_FOREIGN_SAVE_REASONS = (owner, original, loads)


def _restore_foreign_save_reasons():
    global _SESSION_FOREIGN_SAVE_REASONS

    binding = _SESSION_FOREIGN_SAVE_REASONS
    _SESSION_FOREIGN_SAVE_REASONS = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("loads") is wrapper:
        owner.loads = original


_PARSE_ERRORS_LEAD = "Ren'Py could not read the game's script, so the game cannot start:"


def _parse_errors_report(errors):
    pass
    shown = []
    for error in errors[:3]:
        if not isinstance(error, str):
            error = str(error)
        shown.append(error.strip())
    if len(errors) > 3:
        shown.append("(and %d more)" % (len(errors) - 3))
    return _PARSE_ERRORS_LEAD + "\n\n" + "\n\n".join(shown)


def _install_parse_error_reports(renpy):
    pass






    global _SESSION_PARSE_ERROR_REPORTS

    if _SESSION_PARSE_ERROR_REPORTS is not None:
        raise RuntimeError("Ren'Py parse error reports are already active")
    owner = getattr(renpy, "parser", None)
    original = getattr(owner, "report_parse_errors", None)
    if not callable(original):
        return

    def report_parse_errors(*args, **kwargs):
        try:
            return original(*args, **kwargs)
        finally:
            errors = getattr(owner, "parse_errors", None)
            reporter = getattr(getattr(renpy, "error", None), "report_exception", None)
            namespace = getattr(reporter, "__globals__", None)
            if not (isinstance(namespace, dict) and "__zs_reported_exception__" in namespace):
                inner = getattr(reporter, "_zs_original_report_exception", None)
                namespace = getattr(inner, "__globals__", None)
            if (errors and isinstance(namespace, dict) and
                    "__zs_reported_exception__" in namespace and
                    not namespace["__zs_reported_exception__"]):
                namespace["__zs_reported_exception__"] = _parse_errors_report(errors)
            if errors:
                try:
                    _zs_write_fault_snapshot(
                        renpy,
                        exception_info={
                            "type": "ParseError",
                            "message": _parse_errors_report(errors),
                            "frames": [],
                        },
                    )
                except Exception:
                    pass

    owner.report_parse_errors = report_parse_errors
    _SESSION_PARSE_ERROR_REPORTS = (owner, original, report_parse_errors)


def _restore_parse_error_reports():
    global _SESSION_PARSE_ERROR_REPORTS

    binding = _SESSION_PARSE_ERROR_REPORTS
    _SESSION_PARSE_ERROR_REPORTS = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if getattr(owner, "report_parse_errors", None) is wrapper:
        owner.report_parse_errors = original




_ARCHIVE_BUILDER_MARK = b"Made with Ren'Py."


def _archive_paths(renpy, extensions):
    loader = renpy.loader
    arc_files = getattr(loader, "arc_files", None)
    if isinstance(arc_files, list):
        
        return sorted({entry[2] for entry in arc_files})
    paths = set()
    for prefix in renpy.config.archives:
        for extension in extensions:
            try:
                paths.add(loader.transfn(prefix + extension))
            except Exception:
                pass
    return sorted(paths)



_ARCHIVE_OFFSET_HEADERS = (b"RPA-3.0 ", b"RPA-3.2 ", b"RPA-2.0 ")


def _archive_truncation(path, head):
    pass
    if not head.startswith(_ARCHIVE_OFFSET_HEADERS):
        return None
    try:
        offset = int(head[8:24], 16)
    except ValueError:
        return None
    size = _os.path.getsize(path)
    if offset < size:
        import zlib
        with open(path, "rb") as stream:
            stream.seek(offset)
            try:
                zlib.decompress(stream.read())
            except zlib.error as error:
                
                if "Error -5 " not in str(error):
                    return None
            else:
                return None
    return size, offset


def _incomplete_archive_reason(name, truncation):
    return ("Could not load %s: the file is incomplete. It ends at byte %d, "
            "before the end of its index, so it was cut short while it was "
            "downloaded, extracted or copied. Import the complete game "
            "again." % (name, truncation[0]))


def _archive_index_failure_reason(renpy, failed):
    pass






    try:
        handlers = renpy.loader.archive_handlers
        candidates = getattr(handlers, "exts", None)
        if isinstance(candidates, dict):
            
            known = [entry for entries in candidates.values() for entry in entries]
            extensions = set(candidates)
        else:
            known = [(header, handler) for handler in handlers
                     for header in handler.get_supported_headers()]
            extensions = {".rpa", ".rpi"}
        for path in _archive_paths(renpy, extensions):
            with open(path, "rb") as stream:
                head = stream.read(64)
            name = _os.path.relpath(path, _os.path.dirname(renpy.config.gamedir))
            handler = next((handler for header, handler in known if head.startswith(header)), None)
            if handler is None:
                if _ARCHIVE_BUILDER_MARK not in head:
                    continue
                problem = "it is not an archive"
            elif failed:
                truncation = _archive_truncation(path, head)
                if truncation is not None:
                    return _incomplete_archive_reason(name, truncation)
                try:
                    with open(path, "rb") as stream:
                        handler.read_index(stream)
                    continue
                except Exception:
                    problem = "its index is not in a format"
            else:
                continue
            return ("Could not load %s: %s Ren'Py %s can read: the game ships "
                    "a modified or protected Ren'Py engine that ZScripter "
                    "cannot run." % (name, problem, renpy.version_only))
    except Exception:
        return None
    return None


def _install_archive_index_failure_reasons(renpy):
    pass
    global _SESSION_ARCHIVE_INDEX_REASONS

    if _SESSION_ARCHIVE_INDEX_REASONS is not None:
        raise RuntimeError("Ren'Py archive index reasons are already active")
    owner = getattr(renpy, "loader", None)
    original = getattr(owner, "__dict__", {}).get("index_archives")
    if not callable(original):
        return

    def index_archives(*args, **kwargs):
        try:
            result = original(*args, **kwargs)
        except Exception as error:
            reason = _archive_index_failure_reason(renpy, True)
            if reason is None:
                raise
            raise Exception(reason) from error
        reason = _archive_index_failure_reason(renpy, False)
        if reason is not None:
            raise Exception(reason)
        return result

    owner.index_archives = index_archives
    _SESSION_ARCHIVE_INDEX_REASONS = (owner, original, index_archives)


def _restore_archive_index_failure_reasons():
    global _SESSION_ARCHIVE_INDEX_REASONS

    binding = _SESSION_ARCHIVE_INDEX_REASONS
    _SESSION_ARCHIVE_INDEX_REASONS = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("index_archives") is wrapper:
        owner.index_archives = original


_UNKNOWN_CONFIG = _re.compile(
    r"^config\.(?P<name>[A-Za-z_]\w*) is not a known configuration variable\.$")


def _game_engine_defines_config(renpy, name):
    pass




    engine = _os.path.join(_os.path.dirname(renpy.config.gamedir), "renpy")
    with open(_os.path.join(engine, "vc_version.py"), "r", encoding="utf-8", errors="replace") as stream:
        shipped = _re.search(r"(?m)^vc_version\s*=\s*(\d+)", stream.read(4096))
    if shipped is None or int(shipped.group(1)) != int(renpy.vc_version):
        return False
    source = _os.path.join(engine, "config.py")
    if _os.path.isfile(source):
        with open(source, "r", encoding="utf-8", errors="replace") as stream:
            return _re.search(
                r"(?m)^" + _re.escape(name) + r"\s*=", stream.read(4 << 20)) is not None
    
    encoded = name.encode("ascii")
    markers = tuple(bytes([kind, len(encoded)]) + encoded for kind in (0x5A, 0xDA))
    for compiled in ("config.pyc", "config.pyo"):
        path = _os.path.join(engine, compiled)
        if _os.path.isfile(path):
            with open(path, "rb") as stream:
                data = stream.read(4 << 20)
            return any(marker in data for marker in markers)
    return False


def _unknown_config_reason(renpy, message, known):
    pass






    match = _UNKNOWN_CONFIG.match(message)
    if match is None:
        return None
    name = match.group("name")
    if name not in known:
        try:
            known[name] = _game_engine_defines_config(renpy, name)
        except Exception:
            known[name] = False
    if not known[name]:
        return None
    return ("%s The game's own copy of Ren'Py %s adds it in renpy/config.py: "
            "the game was built with a modified Ren'Py engine that ZScripter "
            "cannot run." % (message, renpy.version_only))


def _install_unknown_config_reasons(renpy):
    pass
    global _SESSION_UNKNOWN_CONFIG_REASONS

    if _SESSION_UNKNOWN_CONFIG_REASONS is not None:
        raise RuntimeError("Ren'Py unknown config reasons are already active")
    owner = type(getattr(getattr(renpy, "defaultstore", None), "config", None))
    if owner.__name__ != "_Config":
        return
    known = {}

    def explained(original):
        def wrapper(self, name, *args, **kwargs):
            try:
                return original(self, name, *args, **kwargs)
            except Exception as error:
                if type(error) is Exception and len(error.args) == 1:
                    reason = _unknown_config_reason(renpy, str(error.args[0]), known)
                    if reason is not None:
                        
                        error.args = (reason,)
                raise
        return wrapper

    bindings = []
    for method in ("__setattr__", "__getattr__"):
        original = vars(owner).get(method)
        if callable(original):
            wrapper = explained(original)
            setattr(owner, method, wrapper)
            bindings.append((method, original, wrapper))
    _SESSION_UNKNOWN_CONFIG_REASONS = (owner, bindings)


def _restore_unknown_config_reasons():
    global _SESSION_UNKNOWN_CONFIG_REASONS

    binding = _SESSION_UNKNOWN_CONFIG_REASONS
    _SESSION_UNKNOWN_CONFIG_REASONS = None
    if binding is None:
        return
    owner, bindings = binding
    for method, original, wrapper in bindings:
        if vars(owner).get(method) is wrapper:
            setattr(owner, method, original)


def _code_name(code):
    return getattr(code, "co_qualname", code.co_name)


def _code_signature(code):
    pass
    import types

    constants = tuple(
        ("code", _code_name(constant)) if isinstance(constant, types.CodeType) else constant
        for constant in code.co_consts)
    return code.co_code, constants, code.co_names


def _game_engine_module_code(renpy, relative):
    pass






    import importlib.util
    import marshal
    import tarfile

    version = getattr(_sys.modules.get("renpy.vc_version"), "version", None)
    if not isinstance(version, str) or not version:
        return None
    version = version.encode("ascii")
    root = _os.path.dirname(renpy.config.gamedir)

    def from_bytes(name, data):
        if name.endswith(".py"):
            return compile(data, "renpy/" + relative + ".py", "exec", dont_inherit=True)
        if data[:4] != importlib.util.MAGIC_NUMBER:
            return None
        return marshal.loads(data[16:])

    engine = _os.path.join(root, "renpy")
    stamp = _os.path.join(engine, "vc_version")
    if any(_os.path.isfile(stamp + suffix) for suffix in (".py", ".pyc")):
        for suffix in (".py", ".pyc"):
            path = stamp + suffix
            if _os.path.isfile(path):
                with open(path, "rb") as stream:
                    if version not in stream.read(1 << 16):
                        return None
                break
        for suffix in (".py", ".pyc"):
            path = _os.path.join(engine, relative + suffix)
            if _os.path.isfile(path):
                with open(path, "rb") as stream:
                    return from_bytes(path, stream.read(16 << 20))
        return None

    archive = _os.path.join(root, "private.mp3")
    if not _os.path.isfile(archive):
        return None
    wanted = {"renpy/vc_version.pyc", "renpy/" + relative + ".pyc", "renpy/" + relative + ".py"}
    found = {}
    with tarfile.open(archive, "r:gz") as bundle:
        for member in bundle:
            if member.name in wanted and member.isfile() and member.size <= 16 << 20:
                found[member.name] = bundle.extractfile(member).read()
                if len(found) == 2 and "renpy/vc_version.pyc" in found:
                    break
    if version not in found.get("renpy/vc_version.pyc", b""):
        return None
    for name in ("renpy/" + relative + ".pyc", "renpy/" + relative + ".py"):
        if name in found:
            return from_bytes(name, found[name])
    return None


def _stock_engine_module_code(renpy, relative):
    pass








    import importlib.util
    import marshal

    engine = _os.path.dirname(_os.path.abspath(renpy.__file__))
    source = _os.path.join(engine, *relative.split("/")) + ".py"
    if _os.path.isfile(source):
        with open(source, "rb") as stream:
            return compile(stream.read(), "renpy/" + relative + ".py", "exec", dont_inherit=True)
    for path in (source + "c", importlib.util.cache_from_source(source)):
        if _os.path.isfile(path):
            with open(path, "rb") as stream:
                data = stream.read()
            if data[:4] == importlib.util.MAGIC_NUMBER:
                return marshal.loads(data[16:])
    return None


def _find_code(module, name):
    import types

    pending = [module]
    while pending:
        candidate = pending.pop()
        if _code_name(candidate) == name:
            return candidate
        pending.extend(constant for constant in candidate.co_consts if isinstance(constant, types.CodeType))
    return None


def _modified_engine_reason(renpy, error, cache):
    pass










    engine = _os.path.dirname(_os.path.abspath(renpy.__file__))
    frame = None
    traceback = error.__traceback__
    while traceback is not None:
        filename = traceback.tb_frame.f_code.co_filename.replace("\\", "/")
        if filename.endswith(".py"):
            if filename.startswith("renpy/"):
                frame = (filename[len("renpy/"):-3], traceback.tb_frame.f_code)
            elif _os.path.abspath(filename).startswith(engine + _os.sep):
                frame = (_os.path.relpath(_os.path.abspath(filename), engine)[:-3].replace(_os.sep, "/"),
                         traceback.tb_frame.f_code)
        traceback = traceback.tb_next
    if frame is None:
        return None
    relative, code = frame
    for key, load in (("game", _game_engine_module_code), ("stock", _stock_engine_module_code)):
        if (key, relative) not in cache:
            try:
                cache[key, relative] = load(renpy, relative)
            except Exception:
                cache[key, relative] = None
    module = cache["game", relative]
    stock = cache["stock", relative]
    if module is None or stock is None:
        return None
    stock_function = _find_code(stock, _code_name(code))
    if stock_function is None:
        return None
    game_function = _find_code(module, _code_name(code))
    if game_function is not None and _code_signature(game_function) == _code_signature(stock_function):
        return None
    return ("This game ships its own modified Ren'Py %s, which changes %s in renpy/%s.py. "
            "The stock engine stops there: %s The game was built with a modified Ren'Py "
            "engine that ZScripter cannot run." % (
                renpy.version_only, _code_name(code), relative, str(error)))


def _install_modified_engine_reasons(renpy):
    pass
    global _SESSION_MODIFIED_ENGINE_REASONS

    if _SESSION_MODIFIED_ENGINE_REASONS is not None:
        raise RuntimeError("Ren'Py modified engine reasons are already active")
    owner = getattr(getattr(renpy, "error", None), "TracebackException", None)
    original = getattr(owner, "__dict__", {}).get("__init__")
    if not callable(original):
        return
    cache = {}

    def __init__(self, exception, *args, **kwargs):
        if (type(exception) is Exception and len(exception.args) == 1 and
                not getattr(exception, "_zs_modified_engine_checked", False)):
            try:
                exception._zs_modified_engine_checked = True
                reason = _modified_engine_reason(renpy, exception, cache)
            except Exception:
                reason = None
            if reason is not None:
                exception.args = (reason,)
        return original(self, exception, *args, **kwargs)

    owner.__init__ = __init__
    _SESSION_MODIFIED_ENGINE_REASONS = (owner, original, __init__)


def _restore_modified_engine_reasons():
    global _SESSION_MODIFIED_ENGINE_REASONS

    binding = _SESSION_MODIFIED_ENGINE_REASONS
    _SESSION_MODIFIED_ENGINE_REASONS = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("__init__") is wrapper:
        owner.__init__ = original


def _zs_safe_text(value, limit=512):
    if value is None:
        return None
    try:
        if isinstance(value, bytes):
            text = value.decode("utf-8", "replace")
        else:
            text = "%s" % (value,)
    except Exception:
        try:
            text = repr(value)
        except Exception:
            return ""
    if limit is not None and len(text) > limit:
        text = text[:limit]
    return text


_ZS_HOST_PATH_RE = _re.compile(
    r"(?:/Users/[^/\s\"']+|/var/mobile/Containers/Data/Application/[^/\s\"']+|"
    r"/private/var/mobile/Containers/Data/Application/[^/\s\"']+|"
    r"/data/user/\d+/[^/\s\"']+|/storage/emulated/\d+|"
    r"[A-Za-z]:\\Users\\[^\\\s\"']+)"
)


def _zs_relativize_path(text, renpy=None):
    safe = _zs_safe_text(text, 2048)
    if not safe:
        return safe
    roots = []
    config = getattr(renpy, "config", None) if renpy is not None else None
    gamedir = getattr(config, "gamedir", None) if config is not None else None
    basedir = getattr(config, "basedir", None) if config is not None else None
    savedir = getattr(config, "savedir", None) if config is not None else None
    log_root = globals().get("_SESSION_LOG_ROOT")
    game_root = globals().get("_SESSION_GAME_ROOT")
    for raw, token in (
        (gamedir, "<game>/game"),
        (basedir, "<game>"),
        (game_root, "<game>"),
        (savedir, "<save>"),
        (log_root, "<cache>"),
    ):
        if raw:
            norm = _zs_safe_text(raw, 1024)
            if norm:
                norm = norm.rstrip("/\\")
                if norm:
                    roots.append((len(norm), norm, token))
    roots.sort(key=lambda item: item[0], reverse=True)
    out = safe
    for _length, root, token in roots:
        if root in out:
            out = out.replace(root, token)
    try:
        out = _ZS_HOST_PATH_RE.sub("<host>", out)
    except Exception:
        pass
    return out


def _zs_active_screen_names(renpy, limit=64):
    names = []
    seen = set()
    try:
        display = getattr(renpy, "display", None)
        screen_mod = getattr(display, "screen", None)
        current_fn = getattr(screen_mod, "current_screens", None)
        screens = current_fn() if callable(current_fn) else None
        if screens is not None:
            for scr in screens:
                name = getattr(scr, "screen_name", None)
                if isinstance(name, tuple) and name:
                    name = name[0]
                text = _zs_safe_text(name, 128)
                if text and text not in seen:
                    seen.add(text)
                    names.append(text)
                    if len(names) >= limit:
                        break
    except Exception:
        pass
    if not names:
        try:
            game = getattr(renpy, "game", None)
            contexts = getattr(game, "contexts", None)
            if contexts:
                ctx = contexts[-1]
                scene_lists = getattr(ctx, "scene_lists", None)
                layers = getattr(scene_lists, "layers", None)
                if isinstance(layers, dict):
                    for layer_name in ("screens", "overlay", "transient"):
                        entries = layers.get(layer_name) or ()
                        for entry in entries:
                            tag = getattr(entry, "tag", None)
                            text = _zs_safe_text(tag, 128)
                            if text and text not in seen:
                                seen.add(text)
                                names.append(text)
                                if len(names) >= limit:
                                    break
                        if len(names) >= limit:
                            break
        except Exception:
            pass
    return names


def _zs_record_interaction(renpy):
    global _ZS_INTERACTION_STEP_COUNT
    if renpy is None:
        return
    node_text = None
    file_text = None
    line_num = 0
    interact_type = None
    main_menu = False
    try:
        game = getattr(renpy, "game", None)
        contexts = getattr(game, "contexts", None)
        if contexts:
            ctx = contexts[-1]
            current = getattr(ctx, "current", None)
            if current is not None:
                node_text = _zs_relativize_path(current, renpy)
                if node_text and len(node_text) > 192:
                    node_text = node_text[:192]
            next_node = getattr(ctx, "next_node", None)
            if next_node is not None:
                fname = getattr(next_node, "filename", None)
                if fname is not None:
                    file_text = _zs_relativize_path(fname, renpy)
                    if file_text and len(file_text) > 192:
                        file_text = file_text[:192]
                lno = getattr(next_node, "linenumber", 0)
                if isinstance(lno, int):
                    line_num = lno
            itype = getattr(ctx, "interact_type", None)
            if itype is not None:
                interact_type = _zs_safe_text(itype, 64)
        store = getattr(renpy, "store", None)
        if store is not None:
            main_menu = bool(getattr(store, "main_menu", False))
    except Exception:
        pass
    screens = _zs_active_screen_names(renpy, 32)
    entry = {
        "node": node_text,
        "file": file_text,
        "line": line_num,
        "interact_type": interact_type,
        "screens": screens,
        "main_menu": main_menu,
    }
    if _zs_recent_interactions and _zs_recent_interactions[-1] == entry:
        return
    _ZS_INTERACTION_STEP_COUNT += 1
    if len(_zs_recent_interactions) >= _ZS_RECENT_INTERACTIONS_LIMIT:
        del _zs_recent_interactions[0]
    _zs_recent_interactions.append(entry)


def _zs_start_interact_callback():
    try:
        renpy = _REAL_CANONICAL_MODULES.get("renpy")
        if renpy is not None:
            _zs_record_interaction(renpy)
    except Exception:
        pass


def _zs_extract_exception_frames(exc_obj, renpy):
    frames = []
    try:
        tb = getattr(exc_obj, "__traceback__", None)
        if tb is None:
            exc_info = _sys.exc_info()
            if exc_info and len(exc_info) >= 3:
                tb = exc_info[2]
        count = 0
        while tb is not None and count < 32:
            frame = getattr(tb, "tb_frame", None)
            code = getattr(frame, "f_code", None) if frame is not None else None
            filename = getattr(code, "co_filename", None) if code is not None else None
            func_name = getattr(code, "co_name", None) if code is not None else None
            lineno = getattr(tb, "tb_lineno", 0)
            frames.append({
                "file": _zs_relativize_path(filename, renpy) or "",
                "line": int(lineno) if isinstance(lineno, int) else 0,
                "name": _zs_safe_text(func_name, 128) or "",
            })
            tb = getattr(tb, "tb_next", None)
            count += 1
    except Exception:
        pass
    if not frames:
        try:
            raw_frames = getattr(exc_obj, "frames", None)
            if isinstance(raw_frames, (list, tuple)):
                for item in raw_frames[:32]:
                    if isinstance(item, (list, tuple)) and len(item) >= 3:
                        frames.append({
                            "file": _zs_relativize_path(item[0], renpy) or "",
                            "line": int(item[1]) if isinstance(item[1], int) else 0,
                            "name": _zs_safe_text(item[2], 128) or "",
                        })
        except Exception:
            pass
    return frames


def _zs_build_machine_state_snapshot(renpy, safepoint="mailbox", exception_info=None):
    vi = getattr(_sys, "version_info", (3, 0, 0))
    py_abi = "cp%d%d" % (vi[0], vi[1])
    safe_mode = bool(globals().get("_SESSION_CONFIGURATION_FLAGS", 0) & globals().get("_CONFIGURATION_SAFE_MODE", 0))
    variant = "%s-safe" % (py_abi,) if safe_mode else py_abi
    renpy_version = None
    if renpy is not None:
        renpy_version = _zs_safe_text(
            getattr(renpy, "version_only", None) or getattr(renpy, "version", None),
            64,
        )

    config = getattr(renpy, "config", None) if renpy is not None else None
    game = getattr(renpy, "game", None) if renpy is not None else None
    store = getattr(renpy, "store", None) if renpy is not None else None
    display = getattr(renpy, "display", None) if renpy is not None else None

    contexts_out = []
    call_stack = []
    active_script = None
    active_label = None
    active_line = 0
    wait_state = None
    layer_tags = {}
    active_layers_count = 0

    try:
        contexts = getattr(game, "contexts", None) or ()
        for ctx in list(contexts)[-16:]:
            current = getattr(ctx, "current", None)
            next_node = getattr(ctx, "next_node", None)
            next_file = None
            next_line = 0
            if next_node is not None:
                raw_fn = getattr(next_node, "filename", None)
                if raw_fn is not None:
                    next_file = _zs_relativize_path(raw_fn, renpy)
                raw_ln = getattr(next_node, "linenumber", 0)
                if isinstance(raw_ln, int):
                    next_line = raw_ln
            rstack = getattr(ctx, "return_stack", None) or ()
            rstack_out = []
            for item in list(rstack)[-16:]:
                rstack_out.append(_zs_relativize_path(item, renpy))
            itype = _zs_safe_text(getattr(ctx, "interact_type", None), 64)
            contexts_out.append({
                "current": _zs_relativize_path(current, renpy),
                "nextFile": next_file,
                "nextLine": next_line,
                "interactType": itype,
                "initPhase": bool(getattr(ctx, "init_phase", False)),
                "returnStackDepth": len(rstack),
                "returnStack": rstack_out,
            })
        if contexts_out:
            top = contexts_out[-1]
            active_script = top["nextFile"]
            active_label = top["current"]
            active_line = top["nextLine"]
            wait_state = top["interactType"]
            if active_script or active_label:
                call_stack.append({
                    "script": active_script or "",
                    "label": active_label or "",
                    "pc": 0,
                    "line": active_line,
                })
            for ret_item in reversed(top["returnStack"]):
                if len(call_stack) >= 32:
                    break
                call_stack.append({
                    "script": "",
                    "label": ret_item or "",
                    "pc": 0,
                    "line": 0,
                })
        if contexts:
            top_ctx = contexts[-1]
            scene_lists = getattr(top_ctx, "scene_lists", None)
            layers = getattr(scene_lists, "layers", None)
            if isinstance(layers, dict):
                for lname, entries in list(layers.items())[:16]:
                    lname_str = _zs_safe_text(lname, 64)
                    if not lname_str:
                        continue
                    tags = []
                    if isinstance(entries, (list, tuple)):
                        for entry in entries[:32]:
                            tag = getattr(entry, "tag", None)
                            if tag:
                                tags.append(_zs_safe_text(tag, 64))
                            else:
                                disp = getattr(entry, "displayable", None)
                                if disp is not None:
                                    tags.append(_zs_safe_text(type(disp).__name__, 64))
                    if tags:
                        active_layers_count += 1
                    layer_tags[lname_str] = tags
    except Exception:
        pass

    if exception_info and isinstance(exception_info.get("frames"), list):
        exc_stack = []
        for frame in exception_info["frames"][:32]:
            exc_stack.append({
                "script": _zs_relativize_path(frame.get("file"), renpy) or "",
                "label": _zs_safe_text(frame.get("name"), 128) or "",
                "pc": 0,
                "line": int(frame.get("line", 0) or 0),
            })
        for item in call_stack:
            if len(exc_stack) >= 32:
                break
            exc_stack.append(item)
        call_stack = exc_stack[:32]

    recent_interactions = list(_zs_recent_interactions[-_ZS_RECENT_INTERACTIONS_LIMIT:])
    recent_ops = []
    for item in recent_interactions[-64:]:
        recent_ops.append({
            "script": item.get("file") or "",
            "pc": 0,
            "line": int(item.get("line", 0) or 0),
            "op": item.get("interact_type") or ("main_menu" if item.get("main_menu") else "interact"),
        })

    
    flag_count = 0
    non_zero_flag_count = 0
    numeric_var_count = 0
    string_var_count = 0
    store_key_count = 0
    persistent_key_count = 0
    named_stores = []
    try:
        if store is not None:
            sdict = getattr(store, "__dict__", None)
            if isinstance(sdict, dict):
                store_key_count = len(sdict)
                for k, v in list(sdict.items()):
                    if isinstance(k, str) and k.startswith("_"):
                        continue
                    if isinstance(v, bool):
                        flag_count += 1
                        if v:
                            non_zero_flag_count += 1
                    elif isinstance(v, (int, float)):
                        numeric_var_count += 1
                    elif isinstance(v, (str, bytes)):
                        string_var_count += 1
                    else:
                        try:
                            if type(v).__name__ == "unicode":
                                string_var_count += 1
                        except Exception:
                            pass
        persistent = getattr(game, "persistent", None)
        if persistent is not None:
            pdict = getattr(persistent, "__dict__", None)
            if isinstance(pdict, dict):
                persistent_key_count = len(pdict)
                for k, v in list(pdict.items()):
                    if isinstance(k, str) and k.startswith("_"):
                        continue
                    if isinstance(v, bool):
                        flag_count += 1
                        if v:
                            non_zero_flag_count += 1
                    elif isinstance(v, (int, float)):
                        numeric_var_count += 1
                    elif isinstance(v, (str, bytes)):
                        string_var_count += 1
                    else:
                        try:
                            if type(v).__name__ == "unicode":
                                string_var_count += 1
                        except Exception:
                            pass
        py_mod = getattr(renpy, "python", None) if renpy is not None else None
        sdicts = getattr(py_mod, "store_dicts", None)
        if isinstance(sdicts, dict):
            for name in sorted(sdicts.keys())[:64]:
                sname = _zs_safe_text(name, 96)
                if sname:
                    named_stores.append(sname)
    except Exception:
        pass

    renderer_class = None
    renderer_norm = "unknown"
    try:
        draw = getattr(display, "draw", None)
        if draw is not None:
            renderer_class = _zs_safe_text(type(draw).__name__, 64)
            lower_rc = (renderer_class or "").lower()
            if "gl2" in lower_rc or "gles" in lower_rc or "gl" in lower_rc:
                renderer_norm = "gles3"
            elif "sw" in lower_rc or "soft" in lower_rc:
                renderer_norm = "software"
    except Exception:
        pass

    im_cache_info = {"totalSize": 0, "limit": 0, "entries": 0}
    try:
        im_mod = getattr(display, "im", None)
        cache = getattr(im_mod, "cache", None)
        if cache is not None:
            im_cache_info["totalSize"] = int(getattr(cache, "total_cache_size", 0) or 0)
            im_cache_info["limit"] = int(getattr(cache, "cache_limit", 0) or 0)
            entries = getattr(cache, "cache", None)
            if isinstance(entries, dict):
                im_cache_info["entries"] = len(entries)
    except Exception:
        pass

    audio_channels = {}
    audio_loaded = 0
    audio_playing = 0
    movie_playing = False
    try:
        audio_pkg = getattr(renpy, "audio", None) if renpy is not None else None
        audio_mod = getattr(audio_pkg, "audio", None)
        channels = getattr(audio_mod, "channels", None)
        if isinstance(channels, dict):
            for cname, ch in list(channels.items())[:32]:
                cname_str = _zs_safe_text(cname, 64)
                if not cname_str:
                    continue
                audio_loaded += 1
                is_playing = bool(getattr(ch, "playing", False))
                if is_playing:
                    audio_playing += 1
                is_movie = bool(getattr(ch, "movie", False))
                if is_movie and is_playing:
                    movie_playing = True
                qname = None
                try:
                    playing_obj = getattr(ch, "playing", None)
                    raw_fn = getattr(playing_obj, "filename", None)
                    if raw_fn:
                        qname = _os.path.basename(_zs_safe_text(raw_fn, 256) or "")
                except Exception:
                    pass
                vol = getattr(ch, "context_volume", getattr(ch, "volume", 1.0))
                try:
                    vol = float(vol)
                except Exception:
                    vol = 1.0
                audio_channels[cname_str] = {
                    "playing": is_playing,
                    "loop": bool(getattr(ch, "loop", False)),
                    "movie": is_movie,
                    "volume": vol,
                    "filename": qname,
                }
    except Exception:
        pass

    mounted_archives = []
    try:
        loader = getattr(renpy, "loader", None) if renpy is not None else None
        seen_arcs = set()
        arc_files = getattr(loader, "arc_files", None)
        if isinstance(arc_files, (list, tuple)):
            for entry in arc_files:
                if isinstance(entry, (list, tuple)) and len(entry) >= 3:
                    bname = _os.path.basename(_zs_safe_text(entry[2], 256) or "")
                    if bname and bname not in seen_arcs:
                        seen_arcs.add(bname)
                        mounted_archives.append(bname)
                        if len(mounted_archives) >= 64:
                            break
        if not mounted_archives:
            archives = getattr(loader, "archives", None)
            if isinstance(archives, (list, tuple)):
                for entry in archives:
                    raw = entry[0] if isinstance(entry, (list, tuple)) and entry else entry
                    bname = _os.path.basename(_zs_safe_text(raw, 256) or "")
                    if bname and bname not in seen_arcs:
                        seen_arcs.add(bname)
                        mounted_archives.append(bname)
                        if len(mounted_archives) >= 64:
                            break
    except Exception:
        pass

    rollback_depth = 0
    try:
        rlog = getattr(game, "log", None)
        log_list = getattr(rlog, "log", None)
        if isinstance(log_list, (list, tuple)):
            rollback_depth = len(log_list)
    except Exception:
        pass

    applied_patches = []
    try:
        patch_state = globals().get("_ZSGP_STATE")
        if isinstance(patch_state, dict):
            applied = patch_state.get("applied")
            if isinstance(applied, (list, tuple)):
                applied_patches = [_zs_safe_text(pid, 128) for pid in applied[:64]]
    except Exception:
        pass

    active_screens = _zs_active_screen_names(renpy, 64)
    logical_width = 0
    logical_height = 0
    try:
        logical_width = int(getattr(config, "screen_width", 0) or 0)
        logical_height = int(getattr(config, "screen_height", 0) or 0)
    except Exception:
        pass

    last_error_code = None
    last_error_message = None
    exception_payload = None
    if isinstance(exception_info, dict):
        last_error_code = _zs_safe_text(exception_info.get("type"), 128)
        last_error_message = _zs_safe_text(
            _zs_relativize_path(exception_info.get("message"), renpy), 512
        )
        exception_payload = {
            "type": last_error_code,
            "message": last_error_message,
            "frames": (exception_info.get("frames") or [])[:32],
        }

    phase = "faulted" if exception_payload is not None else "running"
    if phase == "running" and wait_state:
        phase = "waiting"

    return {
        "schema": "zscripter.engine_state.v1",
        "engineId": "renpy",
        "engineVariant": variant,
        "engineVersion": renpy_version,
        "abiVersion": "0x00010012",
        "capture": {
            "status": "fault_cached" if exception_payload is not None else "ok",
            "timestampMs": int(_time.time() * 1000),
            "safepoint": safepoint,
            "truncated": False,
        },
        "execution": {
            "phase": phase,
            "frameCount": 0,
            "stepCount": int(_ZS_INTERACTION_STEP_COUNT),
            "activeScript": active_script,
            "activeLabel": active_label,
            "programCounter": 0,
            "lineNumber": int(active_line or 0),
            "waitState": wait_state,
            "callStack": call_stack[:32],
            "recentOps": recent_ops[:64],
        },
        "data": {
            "redactionPolicy": "safe_primitives_only",
            "flagCount": flag_count,
            "nonZeroFlagCount": non_zero_flag_count,
            "numericVarCount": numeric_var_count,
            "stringVarCount": string_var_count,
            "bankDigests": {},
            "sampleSwitches": {},
            "sampleNumbers": {},
        },
        "media": {
            "logicalWidth": logical_width,
            "logicalHeight": logical_height,
            "renderer": renderer_norm,
            "activeLayers": active_layers_count,
            "loadedTextures": im_cache_info["entries"],
            "audioVoicesLoaded": audio_loaded,
            "audioVoicesPlaying": audio_playing,
            "moviePlaying": movie_playing,
            "choiceCount": 0,
        },
        "io": {
            "mountedArchives": mounted_archives,
            "encoding": "utf-8",
            "compatibilityProfile": _zs_safe_text(globals().get("_SESSION_EXACT_RELEASE"), 64),
            "missingResources": [],
        },
        "faultContext": {
            "lastErrorCode": last_error_code,
            "lastErrorMessage": last_error_message,
            "unimplementedOps": {},
            "recentLogs": [],
        },
        "engineSpecific": {
            "pythonVersion": "%d.%d.%d" % (vi[0], vi[1], vi[2]),
            "safeMode": safe_mode,
            "rendererClass": renderer_class,
            "contexts": contexts_out,
            "recentInteractions": recent_interactions,
            "activeScreens": active_screens,
            "layerTags": layer_tags,
            "appliedGamePatches": applied_patches,
            "audioChannels": audio_channels,
            "imCache": im_cache_info,
            "rollbackDepth": rollback_depth,
            "storeCounts": {
                "store": store_key_count,
                "persistent": persistent_key_count,
                "namedStores": named_stores,
            },
            "exception": exception_payload,
        },
    }


def _zs_write_fault_snapshot(renpy, exception_info=None):
    log_root = globals().get("_SESSION_LOG_ROOT")
    if not log_root or not isinstance(log_root, str) or not _os.path.isdir(log_root):
        return False
    try:
        import json as _zs_json
    except Exception:
        return False
    try:
        payload = _zs_build_machine_state_snapshot(
            renpy,
            safepoint="fault_handler",
            exception_info=exception_info,
        )
        encoded = _zs_json.dumps(payload, ensure_ascii=True, separators=(",", ":"))
        if len(encoded) > 65536:
            payload["capture"]["truncated"] = True
            payload["engineSpecific"]["recentInteractions"] = payload["engineSpecific"]["recentInteractions"][-8:]
            payload["engineSpecific"]["contexts"] = payload["engineSpecific"]["contexts"][-4:]
            payload["execution"]["recentOps"] = payload["execution"]["recentOps"][-16:]
            payload["execution"]["callStack"] = payload["execution"]["callStack"][:16]
            encoded = _zs_json.dumps(payload, ensure_ascii=True, separators=(",", ":"))
        if len(encoded) > 262144:
            payload["capture"]["truncated"] = True
            payload["engineSpecific"]["layerTags"] = {}
            payload["engineSpecific"]["audioChannels"] = {}
            encoded = _zs_json.dumps(payload, ensure_ascii=True, separators=(",", ":"))
        target = _os.path.join(log_root, "zs-fault-snapshot.json")
        temp = _os.path.join(log_root, ".zs-fault-snapshot.json.tmp.%d" % (_os.getpid(),))
        handle = open(temp, "wb")
        try:
            data = encoded.encode("ascii", "replace") if not isinstance(encoded, bytes) else encoded
            handle.write(data)
            handle.flush()
        finally:
            handle.close()
        replace_fn = getattr(_os, "replace", _os.rename)
        replace_fn(temp, target)
        return True
    except Exception:
        return False


def _install_fault_snapshot_reports(renpy):
    global _SESSION_FAULT_SNAPSHOT_REPORTS
    if _SESSION_FAULT_SNAPSHOT_REPORTS is not None:
        return
    owner = getattr(renpy, "error", None)
    original = getattr(owner, "report_exception", None)
    if not callable(original):
        return

    def report_exception_with_snapshot(*args, **kwargs):
        try:
            exc_obj = args[0] if args else None
            exc_type = type(exc_obj).__name__ if exc_obj is not None else "Exception"
            exc_msg = _zs_safe_text(exc_obj, 512)
            frames = _zs_extract_exception_frames(exc_obj, renpy)
            _zs_write_fault_snapshot(
                renpy,
                exception_info={
                    "type": exc_type,
                    "message": exc_msg,
                    "frames": frames,
                },
            )
        except Exception:
            pass
        return original(*args, **kwargs)

    report_exception_with_snapshot._zs_original_report_exception = original
    owner.report_exception = report_exception_with_snapshot
    _SESSION_FAULT_SNAPSHOT_REPORTS = (owner, original, report_exception_with_snapshot)


def _restore_fault_snapshot_reports():
    global _SESSION_FAULT_SNAPSHOT_REPORTS
    binding = _SESSION_FAULT_SNAPSHOT_REPORTS
    _SESSION_FAULT_SNAPSHOT_REPORTS = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if getattr(owner, "report_exception", None) is wrapper:
        owner.report_exception = original


def _host_exception_handler(*exception_details):
    global _SESSION_PENDING_RUNTIME_EXCEPTION
    try:
        if len(exception_details) == 1:
            traceback_exception = exception_details[0]
            summary = traceback_exception.format_exception_only().strip()
            details = (
                traceback_exception.full
                or traceback_exception.simple
                or summary
            )
        elif len(exception_details) == 3:
            short, full, _traceback_filename = exception_details
            short = short if isinstance(short, str) else str(short)
            full = full if isinstance(full, str) else str(full)
            summary = next(
                (
                    line.strip()
                    for line in reversed(short.splitlines())
                    if line.strip()
                ),
                "",
            )
            details = full.strip() or short.strip() or summary
        else:
            raise TypeError("unsupported Ren'Py exception callback signature")
    except Exception:
        summary = "Ren'Py reported a runtime exception."
        details = summary
    summary = summary.strip()[:4096] or "Ren'Py reported a runtime exception."
    if len(details) > 128 * 1024:
        details = details[:128 * 1024] + "\n[diagnostic truncated]"
    _SESSION_PENDING_RUNTIME_EXCEPTION = (summary, details)
    try:
        renpy = _REAL_CANONICAL_MODULES.get("renpy")
        if renpy is not None:
            exc_obj = exception_details[0] if exception_details else None
            exc_type = type(exc_obj).__name__ if exc_obj is not None else "RuntimeException"
            _zs_write_fault_snapshot(
                renpy,
                exception_info={
                    "type": exc_type,
                    "message": summary,
                    "frames": _zs_extract_exception_frames(exc_obj, renpy),
                },
            )
    except Exception:
        pass
    
    
    
    return False


def _publish_pending_runtime_exception_if_visible(renpy):
    global _SESSION_PENDING_RUNTIME_EXCEPTION
    exception_screen = renpy.exports.get_screen("_exception")
    if exception_screen is None:
        return
    pending = _SESSION_PENDING_RUNTIME_EXCEPTION
    if pending is _PUBLISHED_RUNTIME_EXCEPTION:
        return
    if pending is None:
        
        
        
        
        
        
        traceback_exception = getattr(renpy.store, "te", None)
        if traceback_exception is None:
            scope = getattr(exception_screen, "scope", None)
            if isinstance(scope, dict):
                traceback_exception = scope.get("traceback_exception")
        if traceback_exception is None:
            return
        _host_exception_handler(traceback_exception)
        pending = _SESSION_PENDING_RUNTIME_EXCEPTION
        if pending is None:
            return
    try:
        _zs_write_fault_snapshot(
            renpy,
            exception_info={
                "type": "RuntimeException",
                "message": pending[0] if pending else "Runtime exception visible",
                "frames": _zs_extract_exception_frames(getattr(renpy.store, "te", None), renpy),
            },
        )
    except Exception:
        pass
    if not callable(_REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION):
        return
    try:
        _REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION(*pending)
    except Exception:
        return
    
    
    
    
    _SESSION_PENDING_RUNTIME_EXCEPTION = _PUBLISHED_RUNTIME_EXCEPTION


def _bind_host_url_overrides():
    global _REAL_NATIVE_PLATFORM
    global _REAL_NATIVE_OPEN_URL
    global _REAL_NATIVE_SPEAK
    global _REAL_NATIVE_STOP_SPEECH
    global _REAL_NATIVE_APPLE_TTS

    module_name = "_zs_renpy_platform"
    native_platform = _importlib.import_module(module_name)
    if not _is_process_native_module(module_name, native_platform):
        raise RuntimeError("native Ren'Py platform service is not a static builtin")

    if _REAL_NATIVE_PLATFORM is None:
        native_open_url = getattr(native_platform, "open_url", None)
        native_speak = getattr(native_platform, "speak", None)
        native_stop_speech = getattr(native_platform, "stop_speech", None)
        native_apple_tts = getattr(native_platform, "AppleTTS", None)
        if not callable(native_open_url):
            raise RuntimeError("native Ren'Py platform service has no URL opener")
        if not callable(native_speak) or not callable(native_stop_speech):
            raise RuntimeError("native Ren'Py platform service has no speech controls")
        if not isinstance(native_apple_tts, type):
            raise RuntimeError("native Ren'Py platform service has no Apple TTS type")
        _REAL_NATIVE_PLATFORM = native_platform
        _REAL_NATIVE_OPEN_URL = native_open_url
        _REAL_NATIVE_SPEAK = native_speak
        _REAL_NATIVE_STOP_SPEECH = native_stop_speech
        _REAL_NATIVE_APPLE_TTS = native_apple_tts
    else:
        if _REAL_NATIVE_PLATFORM is not native_platform:
            raise RuntimeError("native Ren'Py platform module identity changed")
        if not callable(_REAL_NATIVE_OPEN_URL):
            raise RuntimeError("retained native Ren'Py URL opener is unavailable")
        if not callable(_REAL_NATIVE_SPEAK) or not callable(_REAL_NATIVE_STOP_SPEECH):
            raise RuntimeError("retained native Ren'Py speech controls are unavailable")
        if not isinstance(_REAL_NATIVE_APPLE_TTS, type):
            raise RuntimeError("retained native Ren'Py Apple TTS type is unavailable")
        
        
        
        native_platform.open_url = _REAL_NATIVE_OPEN_URL
        native_platform.speak = _REAL_NATIVE_SPEAK
        native_platform.stop_speech = _REAL_NATIVE_STOP_SPEECH
        native_platform.AppleTTS = _REAL_NATIVE_APPLE_TTS

    _REAL_CANONICAL_MODULES[module_name] = native_platform
    webbrowser = _importlib.import_module("webbrowser")

    def _host_open_url(url, new=0, autoraise=True):
        del new, autoraise
        if isinstance(url, bytes):
            try:
                url = url.decode("utf-8")
            except Exception:
                return False
        if not isinstance(url, str):
            return False
        return bool(_REAL_NATIVE_OPEN_URL(url))

    webbrowser.open = _host_open_url
    webbrowser.open_new = _host_open_url
    webbrowser.open_new_tab = _host_open_url


def _bind_host_tts_override(renpy):
    display = getattr(renpy, "display", None)
    tts = getattr(display, "tts", None)
    if tts is None:
        raise RuntimeError("Ren'Py text-to-speech module is unavailable")
    if not isinstance(_REAL_NATIVE_APPLE_TTS, type):
        raise RuntimeError("native Ren'Py Apple TTS type is unavailable")
    
    
    tts.AppleTTS = _REAL_NATIVE_APPLE_TTS


def _bind_missing_font_fallback(renpy):
    pass
    global _REAL_FONT_LOADER_OWNER
    global _REAL_FONT_LOADER_ORIGINAL
    global _REAL_FONT_LOADER_WRAPPER

    loader = getattr(renpy, "loader", None)
    if loader is None:
        raise RuntimeError("Ren'Py loader is unavailable")
    if _REAL_FONT_LOADER_OWNER is loader:
        if not callable(_REAL_FONT_LOADER_WRAPPER):
            raise RuntimeError("Ren'Py font fallback wrapper is unavailable")
        loader.load = _REAL_FONT_LOADER_WRAPPER
        return
    if _REAL_FONT_LOADER_OWNER is not None:
        raise RuntimeError("Ren'Py font fallback crossed an exact engine boundary")
    original = getattr(loader, "load", None)
    if not callable(original):
        raise RuntimeError("Ren'Py resource loader is unavailable")

    def load_with_missing_font_fallback(name, *args, **kwargs):
        try:
            return original(name, *args, **kwargs)
        except OSError:
            if not isinstance(name, str):
                raise
            normalized = name.lower().split("?", 1)[0]
            if not normalized.endswith((".ttf", ".otf", ".ttc")):
                raise
            if normalized.rsplit("/", 1)[-1] == "dejavusans.ttf":
                raise
            return original("DejaVuSans.ttf", *args, **kwargs)

    _REAL_FONT_LOADER_OWNER = loader
    _REAL_FONT_LOADER_ORIGINAL = original
    _REAL_FONT_LOADER_WRAPPER = load_with_missing_font_fallback
    loader.load = load_with_missing_font_fallback


def _expand_gles_array_initializers(source):
    pass






    if "[" not in source:
        return source
    type_name = r"(?:int|bool|float|[ib]?vec[234]|mat[234])"
    initializer = _re.compile(
        r"\b(?:const\s+)?((?:(?:lowp|mediump|highp)\s+)?" + type_name + r")"
        r"(?:\s*\[\s*(\d*)\s*\])?\s+([A-Za-z_]\w*)\s*"
        r"(?:\[\s*(\d*)\s*\])?\s*=\s*" + type_name + r"\s*\[\s*\d*\s*\]\s*\("
    )
    comment = _re.compile(r"//[^\n]*|/\*.*?\*/", _re.DOTALL)
    output = []
    position = 0
    while True:
        match = initializer.search(source, position)
        if match is None:
            output.append(source[position:])
            return "".join(output)
        depth = 1
        index = match.end()
        separators = [index - 1]
        while index < len(source) and depth:
            character = source[index]
            if character in "([":
                depth += 1
            elif character in ")]":
                depth -= 1
            elif character == "," and depth == 1:
                separators.append(index)
            index += 1
        trailing = _re.compile(r"\s*;").match(source, index)
        before = comment.sub("", source[:match.start()])
        if depth or trailing is None or before.count("{") <= before.count("}"):
            output.append(source[position:match.end()])
            position = match.end()
            continue
        separators.append(index - 1)
        values = [
            comment.sub("", source[start + 1:end]).strip()
            for start, end in zip(separators, separators[1:])
        ]
        line_start = source.rfind("\n", 0, match.start()) + 1
        indent = _re.match(r"[ \t]*", source[line_start:match.start()]).group()
        name = match.group(3)
        lines = ["%s %s[%d];" % (match.group(1), name, len(values))]
        lines.extend(
            "%s[%d] = %s;" % (name, element, value)
            for element, value in enumerate(values)
        )
        output.append(source[position:match.start()])
        output.append(("\n" + indent).join(lines))
        position = trailing.end()


def _normalize_gles_shader_source(source):
    pass







    if not isinstance(source, str) or not source.startswith("#version 100"):
        return source
    source = _expand_gles_array_initializers(source)

    declarations = {}
    declaration = _re.compile(
        r"\b(?:uniform\s+|varying\s+|attribute\s+|in\s+|out\s+|const\s+)?"
        r"(int|float|vec[234]|mat[234])\s+([A-Za-z_]\w*)\b"
    )
    for type_name, name in declaration.findall(source):
        declarations[name] = type_name
    
    
    for name in _re.findall(r"^[ \t]*#[ \t]*define[ \t]+([A-Za-z_]\w*)[ \t]+int[ \t]*\(",
                            source, _re.M):
        declarations[name] = "int"
    integer_names = {
        name for name, type_name in declarations.items()
        if type_name == "int"
    }
    float_names = {
        name for name, type_name in declarations.items()
        if type_name != "int"
    }
    if not float_names:
        return source

    integer_literal = r"(?<![\w.])(\d+)(?![\w.])"
    float_identifier = (
        r"\b(" +
        "|".join(
            _re.escape(name)
            for name in sorted(float_names, key=len, reverse=True)
        ) +
        r")\b"
    )
    int_identifier = (
        None if not integer_names else
        r"\b(" +
        "|".join(
            _re.escape(name)
            for name in sorted(integer_names, key=len, reverse=True)
        ) +
        r")\b"
    )

    def floating_literal(match):
        return match.group(1) + ".0"

    
    
    
    exponent_literal = _re.compile(
        r"(?<![\w.])(?:\d+(?:\.\d*)?|\.\d+)[eE][+\-]?\d+(?![\w.])"
    )
    exponent_prefix = "__zs_gles_exponent_"
    while exponent_prefix in source:
        exponent_prefix += "_"

    
    integer_scalars = sorted(
        (name for name in integer_names
         if _re.search(r"\bint\s+" + _re.escape(name) + r"\s*\[", source) is None),
        key=len, reverse=True,
    )
    integer_prefix = "__zs_gles_integer_"
    while integer_prefix in source:
        integer_prefix += "_"
    integer_scalar = (
        None if not integer_scalars else
        r"(?<![\w.])(?:" + "|".join(_re.escape(name) for name in integer_scalars) +
        r")(?!\w|\s*[\[(])"
    )
    integer_arrays = sorted(set(integer_names) - set(integer_scalars), key=len, reverse=True)
    integer_operands = [_re.escape(integer_prefix) + r"\d+__"]
    if integer_scalar is not None:
        integer_operands.append(integer_scalar)
    if integer_arrays:
        integer_operands.append(
            r"(?<![\w.])(?:" + "|".join(_re.escape(name) for name in integer_arrays) +
            r")\s*\[[^\[\]]*\]"
        )
    integer_operand = (
        None if not integer_names else "(?:" + "|".join(integer_operands) + ")"
    )
    arithmetic = r"\s*[+\-*/%]\s*"
    
    
    integer_partner = r"\s*(?:[+\-*/%]|==|!=|<=|>=|<|>)\s*"
    floating_constant = r"(?<![\w.])(?:\d+\.\d*|\.\d+)(?![\w.])"
    integer_constant_patterns = () if integer_operand is None else (
        _re.compile("(?P<left>" + integer_operand + integer_partner + ")"
                    r"(?P<literal>(?<![\w.])\d+(?![\w.]))(?P<right>)"),
        _re.compile(r"(?P<left>)(?P<literal>(?<![\w.])\d+(?![\w.]))"
                    "(?P<right>" + integer_partner + integer_operand + ")"),
    )

    def normalize_code(code):
        if not code.strip() or code.lstrip().startswith("#"):
            return code

        protected_exponents = []

        def protect_exponent(match):
            name = exponent_prefix + str(len(protected_exponents)) + "__"
            protected_exponents.append((name, match.group(0)))
            return name

        code = exponent_literal.sub(protect_exponent, code)
        protected_integers = []

        if integer_operand is not None:
            
            
            
            
            def protect_integer(match):
                name = integer_prefix + str(len(protected_integers)) + "__"
                protected_integers.append((name, match.group("literal")))
                return match.group("left") + name + match.group("right")

            changed = True
            while changed:
                changed = False
                for pattern in integer_constant_patterns:
                    code, count = pattern.subn(protect_integer, code)
                    changed = changed or bool(count)

        if integer_scalar is not None:
            
            
            code = _re.sub(
                "(" + integer_scalar + ")(" + arithmetic + floating_constant + ")",
                lambda match: "float(" + match.group(1) + ")" + match.group(2),
                code,
            )
            code = _re.sub(
                "(" + floating_constant + arithmetic + ")(" + integer_scalar + ")",
                lambda match: match.group(1) + "float(" + match.group(2) + ")",
                code,
            )

        
        
        
        if int_identifier is not None:
            code = _re.sub(
                int_identifier + r"(\s*(?:<=|>=|<|>)\s*)" + float_identifier,
                lambda match: (
                    "float(" + match.group(1) + ")" +
                    match.group(2) + match.group(3)
                ),
                code,
            )
            code = _re.sub(
                float_identifier + r"(\s*(?:<=|>=|<|>)\s*)" + int_identifier,
                lambda match: (
                    match.group(1) + match.group(2) +
                    "float(" + match.group(3) + ")"
                ),
                code,
            )

        
        
        
        code = _re.sub(
            float_identifier + r"(\s*[+\-*/]\s*)" + integer_literal,
            lambda match: (
                match.group(1) + match.group(2) +
                match.group(3) + ".0"
            ),
            code,
        )
        code = _re.sub(
            integer_literal + r"(\s*[+\-*/]\s*)" + float_identifier,
            lambda match: (
                match.group(1) + ".0" +
                match.group(2) + match.group(3)
            ),
            code,
        )

        
        
        
        call_pattern = _re.compile(
            r"\b(clamp|mod|min|max|mix|step|smoothstep|pow)\s*"
            r"\(([^()]*)\)"
        )

        def normalize_call(match):
            arguments = match.group(2)
            if not _re.search(float_identifier, arguments):
                return match.group(0)
            arguments = _re.sub(
                integer_literal,
                floating_literal,
                arguments,
            )
            return match.group(1) + "(" + arguments + ")"

        code = call_pattern.sub(normalize_call, code)
        if (
            _re.search(float_identifier, code)
            and _re.search(r"\bint\s+[A-Za-z_]\w*", code) is None
        ):
            code = _re.sub(
                r"(?<![\w.\[])(\d+)(?![\w.\]])",
                floating_literal,
                code,
            )
        for name, literal in protected_exponents + protected_integers:
            code = code.replace(name, literal)
        return code

    normalized = []
    for line in source.splitlines(keepends=True):
        code, separator, comment = line.partition("//")
        normalized.append(normalize_code(code) + separator + comment)
    return "".join(normalized)


def _bind_gles_shader_source_normalizer(renpy):
    pass







    global _REAL_SHADER_SOURCE_OWNER
    global _REAL_SHADER_SOURCE_ORIGINAL
    global _REAL_SHADER_SOURCE_WRAPPER
    global _REAL_SHADER_GET_ORIGINAL
    global _REAL_SHADER_GET_WRAPPER

    owner = _sys.modules.get("renpy.gl2.gl2shadercache")
    if owner is None:
        owner = getattr(getattr(renpy, "gl2", None), "gl2shadercache", None)
    if owner is None:
        return
    cache_type = getattr(owner, "ShaderCache", None)
    if _REAL_SHADER_SOURCE_OWNER is owner:
        if not callable(_REAL_SHADER_SOURCE_WRAPPER):
            raise RuntimeError("Ren'Py GLES source normalizer is unavailable")
        owner.source = _REAL_SHADER_SOURCE_WRAPPER
        if callable(_REAL_SHADER_GET_WRAPPER) and cache_type is not None:
            cache_type.get = _REAL_SHADER_GET_WRAPPER
        return
    if _REAL_SHADER_SOURCE_OWNER is not None:
        raise RuntimeError("Ren'Py GLES source normalizer crossed an engine boundary")
    original = getattr(owner, "source", None)
    if not callable(original):
        return
    _SHADER_SOURCE_NORMALIZING[0] = False

    def source(*args, **kwargs):
        result = original(*args, **kwargs)
        gles = kwargs.get("gles", args[4] if len(args) > 4 else False)
        if not gles or not _SHADER_SOURCE_NORMALIZING[0]:
            return result
        return _normalize_gles_shader_source(result)

    _REAL_SHADER_SOURCE_OWNER = owner
    _REAL_SHADER_SOURCE_ORIGINAL = original
    _REAL_SHADER_SOURCE_WRAPPER = source
    owner.source = source

    original_get = vars(cache_type).get("get") if cache_type is not None else None
    if not callable(original_get):
        
        _SHADER_SOURCE_NORMALIZING[0] = True
        return

    def get(cache, *args, **kwargs):
        try:
            return original_get(cache, *args, **kwargs)
        except Exception as error:
            if type(error).__name__ != "ShaderError" or _SHADER_SOURCE_NORMALIZING[0]:
                raise
            _SHADER_SOURCE_NORMALIZING[0] = True
            try:
                return original_get(cache, *args, **kwargs)
            except Exception as retry_error:
                if type(retry_error).__name__ != "ShaderError":
                    raise
                
                raise error
            finally:
                _SHADER_SOURCE_NORMALIZING[0] = False

    _REAL_SHADER_GET_ORIGINAL = original_get
    _REAL_SHADER_GET_WRAPPER = get
    cache_type.get = get


def _read_alternate_rpyc_slot(script_module, infile, requested_slot):
    pass
    struct_module = vars(script_module).get("struct")
    zlib_module = vars(script_module).get("zlib")
    if struct_module is None or zlib_module is None:
        return None
    try:
        infile.seek(0)
        payload = infile.read()
    except Exception:
        return None
    if not isinstance(payload, bytes) or len(payload) < 36:
        return None

    upper = min(64, len(payload) - 24)
    for header_length in range(11, upper + 1):
        header = payload[:header_length]
        if not header or any(value < 0x20 or value > 0x7e for value in header):
            continue
        position = header_length
        entries = {}
        valid = False
        for _ in range(32):
            if position + 12 > len(payload):
                break
            try:
                slot, start, length = struct_module.unpack(
                    "<III",
                    payload[position:position + 12],
                )
            except Exception:
                break
            position += 12
            if slot == 0:
                valid = bool(entries)
                break
            if (
                slot in entries
                or start < position
                or length == 0
                or start > len(payload)
                or length > len(payload) - start
            ):
                break
            entries[slot] = (start, length)
        if not valid or requested_slot not in entries:
            continue
        start, length = entries[requested_slot]
        try:
            return zlib_module.decompress(payload[start:start + length])
        except Exception:
            continue
    return None


def _bind_alternate_rpyc_reader(renpy):
    pass
    global _REAL_SCRIPT_READER_OWNER
    global _REAL_SCRIPT_READER_ORIGINAL
    global _REAL_SCRIPT_READER_WRAPPER

    script_module = _sys.modules.get("renpy.script")
    owner = getattr(script_module, "Script", None)
    if owner is None:
        return
    if _REAL_SCRIPT_READER_OWNER is owner:
        owner.read_rpyc_data = _REAL_SCRIPT_READER_WRAPPER
        return
    if _REAL_SCRIPT_READER_OWNER is not None:
        raise RuntimeError("Ren'Py RPYC reader crossed an engine boundary")
    original = getattr(owner, "read_rpyc_data", None)
    if not callable(original):
        return

    def read_rpyc_data(instance, infile, slot, *args, **kwargs):
        original_error = None
        try:
            result = original(instance, infile, slot, *args, **kwargs)
            if result is not None:
                return result
        except Exception as exc:
            original_error = exc
        result = _read_alternate_rpyc_slot(script_module, infile, slot)
        if result is not None:
            return result
        if original_error is not None:
            raise original_error
        return None

    _REAL_SCRIPT_READER_OWNER = owner
    _REAL_SCRIPT_READER_ORIGINAL = original
    _REAL_SCRIPT_READER_WRAPPER = read_rpyc_data
    owner.read_rpyc_data = read_rpyc_data


def _bind_keyed_rpa2_reader(renpy):
    pass
    global _REAL_RPA2_READER_OWNER
    global _REAL_RPA2_READER_ORIGINAL
    global _REAL_RPA2_READER_WRAPPER

    loader = _sys.modules.get("renpy.loader")
    owner = getattr(loader, "RPAv2ArchiveHandler", None)
    if owner is None:
        return
    if _REAL_RPA2_READER_OWNER is owner:
        owner.read_index = staticmethod(_REAL_RPA2_READER_WRAPPER)
        return
    if _REAL_RPA2_READER_OWNER is not None:
        raise RuntimeError("Ren'Py RPA-2 reader crossed an engine boundary")
    original = getattr(owner, "read_index", None)
    if not callable(original):
        return

    def read_index(infile):
        try:
            infile.seek(0)
            header = infile.readline(80)
        except Exception:
            return original(infile)
        if isinstance(header, bytes):
            try:
                header_text = header.decode("ascii")
            except UnicodeDecodeError:
                header_text = ""
        else:
            header_text = header
        match = _re.fullmatch(
            r"RPA-2\.0 ([0-9a-fA-F]{16}) ([0-9a-fA-F]{8})\r?\n",
            header_text,
        )
        if match is None:
            infile.seek(0)
            return original(infile)
        offset = int(match.group(1), 16)
        key = int(match.group(2), 16)
        infile.seek(offset)
        index = vars(loader)["loads"](
            vars(loader)["zlib"].decompress(infile.read())
        )
        if not isinstance(index, dict):
            raise ValueError("keyed RPA-2 index is not a dictionary")
        start_to_bytes = vars(loader).get("start_to_bytes", lambda value: value)
        for name, entries in tuple(index.items()):
            converted = []
            for entry in entries:
                if len(entry) == 2:
                    converted.append((entry[0] ^ key, entry[1] ^ key))
                elif len(entry) == 3:
                    converted.append(
                        (
                            entry[0] ^ key,
                            entry[1] ^ key,
                            start_to_bytes(entry[2]),
                        )
                    )
                else:
                    raise ValueError("keyed RPA-2 index entry has invalid shape")
            index[name] = converted
        return index

    _REAL_RPA2_READER_OWNER = owner
    _REAL_RPA2_READER_ORIGINAL = original
    _REAL_RPA2_READER_WRAPPER = read_index
    owner.read_index = staticmethod(read_index)


def _default_bar_thumb_align():
    pass







    default = getattr(getattr(_sys.modules.get("store"), "style", None), "default", None)
    if default is None:
        return
    try:
        if default.thumb_align is None:
            default.thumb_align = 0.0
    except AttributeError:
        pass


def _bind_bar_thumb_align_default(renpy):
    callbacks = getattr(renpy.config, "build_styles_callbacks", None)
    if isinstance(callbacks, list) and _default_bar_thumb_align not in callbacks:
        callbacks.append(_default_bar_thumb_align)


def _bind_legacy_live_composite(renpy):
    pass
    global _REAL_LIVE_COMPOSITE_OWNER
    global _REAL_LIVE_COMPOSITE_ORIGINAL
    global _REAL_LIVE_COMPOSITE_WRAPPER

    layout = _sys.modules.get("renpy.display.layout")
    if layout is None:
        return
    if _REAL_LIVE_COMPOSITE_OWNER is layout:
        layout.LiveComposite = _REAL_LIVE_COMPOSITE_WRAPPER
        for owner in (
            getattr(renpy, "defaultstore", None),
            getattr(renpy, "store", None),
            _sys.modules.get("renpy.defaultstore"),
            _sys.modules.get("renpy.store"),
            _sys.modules.get("store"),
        ):
            if (
                owner is not None
                and getattr(owner, "LiveComposite", None)
                is _REAL_LIVE_COMPOSITE_ORIGINAL
            ):
                owner.LiveComposite = _REAL_LIVE_COMPOSITE_WRAPPER
        return
    if _REAL_LIVE_COMPOSITE_OWNER is not None:
        raise RuntimeError("Ren'Py LiveComposite crossed an engine boundary")
    original = getattr(layout, "LiveComposite", None)
    if not callable(original):
        return

    def LiveComposite(size, *args, **properties):
        positions = args[0::2]
        if len(args) % 2 == 0 and all(len(pos) == 2 for pos in positions):
            return original(size, *args, **properties)
        if len(args) % 2 != 0:
            raise Exception("LiveComposite requires position/displayable pairs.")
        if any(len(pos) not in (2, 4) for pos in positions):
            raise ValueError("LiveComposite positions require 2 or 4 components")
        properties.setdefault("style", "image_placement")
        width, height = size
        result = layout.Fixed(
            xmaximum=width,
            ymaximum=height,
            xminimum=width,
            yminimum=height,
            **properties,
        )
        for position, widget in zip(positions, args[1::2]):
            if len(position) == 2:
                xpos, ypos = position
                xanchor = yanchor = 0
            else:
                xpos, ypos, xanchor, yanchor = position
            result.add(
                layout.Position(
                    widget,
                    xpos=xpos,
                    xanchor=xanchor,
                    ypos=ypos,
                    yanchor=yanchor,
                )
            )
        return result

    _REAL_LIVE_COMPOSITE_OWNER = layout
    _REAL_LIVE_COMPOSITE_ORIGINAL = original
    _REAL_LIVE_COMPOSITE_WRAPPER = LiveComposite
    layout.LiveComposite = LiveComposite
    for owner in (
        getattr(renpy, "defaultstore", None),
        getattr(renpy, "store", None),
        _sys.modules.get("renpy.defaultstore"),
        _sys.modules.get("renpy.store"),
        _sys.modules.get("store"),
    ):
        if owner is not None and getattr(owner, "LiveComposite", None) is original:
            owner.LiveComposite = LiveComposite


def _install_catalog_exact_version_module(exact_release):
    pass















    if not isinstance(exact_release, str):
        raise RuntimeError("exact Ren'Py release identity is unavailable")
    pieces = exact_release.split(".")
    if len(pieces) < 4 or any(not piece.isdigit() for piece in pieces[:4]):
        return False
    if "renpy.vc_version" in _sys.modules:
        return False

    package_root = None
    for root in _sys.path:
        if not isinstance(root, str) or not _os.path.isabs(root):
            continue
        candidate = _os.path.join(root, "renpy")
        if any(
            _os.path.isfile(_os.path.join(candidate, name))
            for name in ("__init__.py", "__init__.pyc", "__init__.pyo")
        ):
            package_root = candidate
            break
    if package_root is None:
        return False

    for name in ("vc_version.py", "vc_version.pyc", "vc_version.pyo"):
        if _os.path.isfile(_os.path.join(package_root, name)):
            return False
    pycache = _os.path.join(package_root, "__pycache__")
    if _os.path.isdir(pycache):
        try:
            if any(
                name.startswith("vc_version.") and name.endswith(".pyc")
                for name in _os.listdir(pycache)
            ):
                return False
        except OSError as exc:
            raise RuntimeError(
                "exact Ren'Py version metadata could not be inspected"
            ) from exc

    versions_path = _os.path.join(package_root, "versions.py")
    if not _os.path.isfile(versions_path):
        return False
    with _builtins.open(versions_path, "r", encoding="utf-8-sig") as stream:
        versions_source = stream.read()
    semantic_version = ".".join(pieces[:3])
    matches = _re.findall(
        r"""Version\(\s*["']([^"']+)["']\s*,\s*"""
        + str(_sys.version_info.major)
        + r"""\s*,\s*["']"""
        + _re.escape(semantic_version)
        + r"""["']\s*,\s*["']([^"']+)["']\s*\)""",
        versions_source,
    )
    if len(matches) != 1:
        raise RuntimeError(
            "exact Ren'Py tree has no unique catalog version row"
        )
    branch, version_name = matches[0]

    module = _types.ModuleType("renpy.vc_version")
    module.__package__ = "renpy"
    module.__file__ = "<catalog-exact-version>"
    module.branch = branch
    
    
    
    module.official = False
    module.nightly = False
    module.version = exact_release
    module.version_name = version_name
    _sys.modules["renpy.vc_version"] = module
    return True


def _project_exact_release_identity(renpy, exact_release):
    pass
    if not isinstance(exact_release, str):
        raise RuntimeError("exact Ren'Py release identity is unavailable")
    pieces = exact_release.split(".")
    if len(pieces) < 4 or any(not piece.isdigit() for piece in pieces[:4]):
        return
    selected = tuple(int(piece) for piece in pieces[:4])
    current = getattr(renpy, "version_tuple", None)
    if not isinstance(current, tuple) or len(current) < 4:
        return
    if tuple(current[:3]) != selected[:3]:
        raise RuntimeError("exact Ren'Py release disagrees with its engine tree")
    if (
        current[3] != selected[3]
        and (current[3] != 0 or selected[3] == 0)
    ):
        raise RuntimeError("exact Ren'Py build identity is inconsistent")
    projected_tuple = selected + tuple(current[4:])

    
    
    
    
    
    owners = []
    for owner in (
        renpy,
        getattr(renpy, "exports", None),
        getattr(renpy, "defaultstore", None),
        getattr(renpy, "store", None),
        _sys.modules.get("renpy.exports"),
        _sys.modules.get("renpy.defaultstore"),
        _sys.modules.get("renpy.store"),
        _sys.modules.get("store"),
    ):
        if owner is not None and all(owner is not item for item in owners):
            owners.append(owner)

    for owner in owners:
        namespace = vars(owner)
        owner_tuple = namespace.get("version_tuple")
        if (
            owner is renpy
            or owner_tuple is current
            or (
                isinstance(owner_tuple, tuple)
                and len(owner_tuple) >= 4
                and tuple(owner_tuple[:3]) == selected[:3]
            )
        ):
            namespace["version_tuple"] = projected_tuple
        if isinstance(namespace.get("version_only"), str):
            namespace["version_only"] = exact_release
        version = namespace.get("version")
        if isinstance(version, str):
            namespace["version"] = _re.sub(
                r"\d+\.\d+\.\d+(?:\.\d+)?",
                exact_release,
                version,
                count=1,
            )


def _bind_session_controls(renpy):
    global _REAL_NATIVE_CONTROL
    global _REAL_NATIVE_MEDIA_CLEANUP
    global _REAL_NATIVE_PUBLISH_INTERACTION_STATE
    global _REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD
    global _REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION
    global _REAL_PERIODIC_CALLBACK
    global _REAL_INTERACTION_CALLBACK
    global _REAL_EXCEPTION_HANDLER

    _bind_host_url_overrides()
    _bind_host_tts_override(renpy)
    _bind_host_multi_persistent_override(renpy)
    _bind_missing_font_fallback(renpy)
    _project_exact_release_identity(renpy, _SESSION_EXACT_RELEASE)
    _bind_embedded_media_channel_fallback(renpy)
    _bind_audio_channel_reserve(renpy)
    _bind_gles_shader_source_normalizer(renpy)
    _bind_alternate_rpyc_reader(renpy)
    _bind_keyed_rpa2_reader(renpy)
    _bind_legacy_live_composite(renpy)
    _bind_bar_thumb_align_default(renpy)
    _project_desktop_script_platform(renpy)
    _install_ios_steam_guard(renpy)
    _install_host_quit_event(renpy)
    _install_icloud_persistent_merge(renpy)
    _install_host_relaunch(renpy)
    _install_utter_restart_bridge(renpy)
    if not (_SESSION_CONFIGURATION_FLAGS & _CONFIGURATION_SAFE_MODE):
        globals().get("_zs_load_optional_integrations", lambda: None)()
        globals().get("_zs_translation_install", lambda engine: None)(renpy)
        globals().get("_zs_variables_install", lambda engine: None)(renpy)
    
    globals().get("_zs_mouse_mode_install", lambda engine, **kw: None)(
        renpy, safe_mode=bool(_SESSION_CONFIGURATION_FLAGS & _CONFIGURATION_SAFE_MODE))
    
    globals().get("_zs_movie_frame_size_install", lambda engine: None)(renpy)
    
    globals().get("_zs_movie_clock_install", lambda engine: None)(renpy)
    
    globals().get("_zs_gl1_texture_release_install", lambda engine: None)(renpy)
    
    globals().get("_zs_image_cache_budget_install", lambda engine: None)(renpy)
    
    
    globals().get("_zs_legacy_game_install", lambda engine: None)(renpy)
    
    globals().get("_zs_text_input_install", lambda engine: None)(renpy)
    
    globals().get("_zs_game_audio_mute_install", lambda engine: None)(renpy)

    native_control = _importlib.import_module("_zs_renpy_native_control")
    if not _is_process_native_module("_zs_renpy_native_control", native_control):
        raise RuntimeError("native Ren'Py control is not a static builtin")
    if not callable(getattr(native_control, "poll", None)):
        raise RuntimeError("native Ren'Py control has no poll function")
    native_control_dict = vars(native_control)
    if not isinstance(native_control_dict, dict):
        raise RuntimeError("native Ren'Py control has no module dictionary")

    if _REAL_NATIVE_CONTROL is None:
        native_media_cleanup = native_control_dict.get("_cleanup_media")
        if not callable(native_media_cleanup):
            raise RuntimeError("native Ren'Py control has no media cleanup function")
        publish_interaction_state = native_control_dict.get(
            "_publish_interaction_state"
        )
        if not callable(publish_interaction_state):
            raise RuntimeError(
                "native Ren'Py control has no interaction-state publisher"
            )
        notify_skip_blocked = native_control_dict.get(
            "_notify_skip_blocked_by_unread"
        )
        if not callable(notify_skip_blocked):
            raise RuntimeError(
                "native Ren'Py control has no unread-skip notifier"
            )
        publish_runtime_exception = native_control_dict.get(
            "_publish_runtime_exception"
        )
        if not callable(publish_runtime_exception):
            raise RuntimeError(
                "native Ren'Py control has no runtime-exception publisher"
            )
        try:
            delattr(native_control, "_cleanup_media")
            delattr(native_control, "_publish_interaction_state")
            delattr(native_control, "_notify_skip_blocked_by_unread")
            delattr(native_control, "_publish_runtime_exception")
        except Exception as exc:
            raise RuntimeError(
                "native Ren'Py private controls could not be hidden"
            ) from exc
        if (
            "_cleanup_media" in vars(native_control)
            or "_publish_interaction_state" in vars(native_control)
            or "_notify_skip_blocked_by_unread" in vars(native_control)
            or "_publish_runtime_exception" in vars(native_control)
        ):
            raise RuntimeError("native Ren'Py private controls remained game-visible")
        _REAL_NATIVE_CONTROL = native_control
        _REAL_NATIVE_MEDIA_CLEANUP = native_media_cleanup
        _REAL_NATIVE_PUBLISH_INTERACTION_STATE = publish_interaction_state
        _REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD = notify_skip_blocked
        _REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION = publish_runtime_exception
    else:
        if _REAL_NATIVE_CONTROL is not native_control:
            raise RuntimeError("native Ren'Py control module identity changed")
        if "_cleanup_media" in native_control_dict:
            raise RuntimeError("native Ren'Py media cleanup was re-exposed")
        if "_publish_interaction_state" in native_control_dict:
            raise RuntimeError(
                "native Ren'Py interaction-state publisher was re-exposed"
            )
        if "_notify_skip_blocked_by_unread" in native_control_dict:
            raise RuntimeError("native Ren'Py unread-skip notifier was re-exposed")
        if "_publish_runtime_exception" in native_control_dict:
            raise RuntimeError("native Ren'Py exception publisher was re-exposed")
        if not callable(_REAL_NATIVE_MEDIA_CLEANUP):
            raise RuntimeError("retained native Ren'Py media cleanup is unavailable")
        if not callable(_REAL_NATIVE_PUBLISH_INTERACTION_STATE):
            raise RuntimeError(
                "retained native Ren'Py interaction-state publisher is unavailable"
            )
        if not callable(_REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD):
            raise RuntimeError(
                "retained native Ren'Py unread-skip notifier is unavailable"
            )
        if not callable(_REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION):
            raise RuntimeError(
                "retained native Ren'Py exception publisher is unavailable"
            )
    if not (_SESSION_CONFIGURATION_FLAGS & _CONFIGURATION_SAFE_MODE):
        globals().get("_zs_progress_install", lambda engine, native: None)(renpy, native_control)
        _bind_unread_skip_gate(renpy, _REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD,
                              lambda: _drain_native_controls(renpy))
    _take_frame_viewport_publisher(native_control)
    _REAL_CANONICAL_MODULES["_zs_renpy_native_control"] = native_control

    if _REAL_PERIODIC_CALLBACK is None:
        _REAL_PERIODIC_CALLBACK = _host_periodic_callback
    if _REAL_INTERACTION_CALLBACK is None:
        _REAL_INTERACTION_CALLBACK = _host_interaction_callback
    if _REAL_EXCEPTION_HANDLER is None:
        _REAL_EXCEPTION_HANDLER = _host_exception_handler
    renpy.config.exception_handler = _REAL_EXCEPTION_HANDLER
    periodic_callbacks = renpy.config.periodic_callbacks
    interaction_callbacks = renpy.config.interact_callbacks
    if not isinstance(periodic_callbacks, list):
        raise RuntimeError("Ren'Py periodic callback registry is not a list")
    if not isinstance(interaction_callbacks, list):
        raise RuntimeError("Ren'Py interaction callback registry is not a list")
    periodic_callbacks[:] = [
        callback
        for callback in periodic_callbacks
        if callback is not _REAL_PERIODIC_CALLBACK
    ]
    interaction_callbacks[:] = [
        callback
        for callback in interaction_callbacks
        if callback is not _REAL_INTERACTION_CALLBACK
    ]
    periodic_callbacks.append(_REAL_PERIODIC_CALLBACK)
    interaction_callbacks.append(_REAL_INTERACTION_CALLBACK)
    start_interact_callbacks = getattr(renpy.config, "start_interact_callbacks", None)
    if isinstance(start_interact_callbacks, list):
        start_interact_callbacks[:] = [
            cb for cb in start_interact_callbacks if cb is not _zs_start_interact_callback
        ]
        start_interact_callbacks.append(_zs_start_interact_callback)
    _install_renderer_info_startup(renpy)
    globals().get("_zs_game_patches_install", lambda *args: None)(
        renpy, _SESSION_CONFIGURATION_FLAGS, _SESSION_EXACT_RELEASE)
    _install_preframe_screenshot_guard(renpy)
    _install_first_draw_probe(renpy)
    
    _install_tagged_rpyc_reader(renpy)
    _install_script_load_failure_reasons(renpy)
    _install_archived_script_shadowing(renpy)
    _install_session_runtime_compat(renpy)
    _install_fault_snapshot_reports(renpy)
    _install_parse_error_reports(renpy)
    _install_foreign_save_reasons(renpy)
    _install_archive_index_failure_reasons(renpy)
    _install_unknown_config_reasons(renpy)
    _install_modified_engine_reasons(renpy)
    _install_startup_stage_probe(renpy)
    _install_ios_resize_texture_guard(renpy)
    _install_ios_fullscreen_guard(renpy)

    gestures = renpy.config.gestures
    if not isinstance(gestures, dict):
        raise RuntimeError("Ren'Py gesture registry is not a dict")
    if not (_SESSION_CONFIGURATION_FLAGS & _CONFIGURATION_SAFE_MODE) and gestures.get("n") == "rollback":
        del gestures["n"]
    
    

    if not isinstance(_SESSION_LOG_ROOT, str) or not _os.path.isabs(_SESSION_LOG_ROOT):
        raise RuntimeError("session log root is unavailable")
    renpy.config.screenshot_pattern = _settle_screenshot_root(_SESSION_LOG_ROOT)


def _arm_import_all_guard(renpy):
    renpy.import_all = _guarded_import_all
    exports = getattr(renpy, "exports", None)
    if exports is not None:
        
        
        exports.import_all = _guarded_import_all


def _host_get_alternate_base(basedir, always=False):
    
    
    
    return basedir


def _bind_host_platform_overrides(renpy):
    bootstrap = getattr(renpy, "bootstrap", None)
    exports = getattr(renpy, "exports", None)
    if bootstrap is None or exports is None:
        raise RuntimeError("Ren'Py platform override targets are unavailable")
    bootstrap.get_alternate_base = _host_get_alternate_base
    exports.get_alternate_base = _host_get_alternate_base


def _rejects_ios_multi_persistent(function):
    pass
    code = getattr(function, "__code__", None)
    if code is None:
        return False
    return any(
        isinstance(value, str)
        and "MultiPersistent is not supported on iOS" in value
        for value in code.co_consts
    )


def _host_multi_persistent(*args, **kwargs):
    pass
    original = _REAL_MULTIPERSISTENT_ORIGINAL
    renpy = _sys.modules.get("renpy")
    if not callable(original) or renpy is None:
        raise RuntimeError("Ren'Py MultiPersistent host capability is unavailable")

    with _REAL_MULTIPERSISTENT_LOCK:
        namespace = vars(renpy)
        if "ios" not in namespace:
            raise RuntimeError("Ren'Py iOS platform identity is unavailable")
        prior_ios = namespace["ios"]
        environment_name = "RENPY_MULTIPERSISTENT"
        missing = object()
        prior_root = _os.environ.get(environment_name, missing)
        existing_root = prior_root.strip() if isinstance(prior_root, str) else ""
        persistent_root = existing_root or _os.path.expanduser(
            "~/Library/Application Support/ZScripter/RenPyMultiPersistent"
        )
        try:
            
            
            
            
            namespace["ios"] = False
            _os.environ[environment_name] = persistent_root
            return original(*args, **kwargs)
        finally:
            namespace["ios"] = prior_ios
            if prior_root is missing:
                _os.environ.pop(environment_name, None)
            else:
                _os.environ[environment_name] = prior_root


def _bind_host_multi_persistent_override(renpy):
    pass
    global _REAL_MULTIPERSISTENT_ORIGINAL

    owners = []
    for owner in (
        vars(renpy).get("persistent"),
        vars(renpy).get("loadsave"),
        vars(renpy).get("exports"),
        vars(renpy).get("defaultstore"),
        vars(renpy).get("store"),
        _sys.modules.get("renpy.persistent"),
        _sys.modules.get("renpy.loadsave"),
        _sys.modules.get("renpy.exports"),
        _sys.modules.get("renpy.defaultstore"),
        _sys.modules.get("renpy.store"),
        _sys.modules.get("store"),
    ):
        if owner is not None and all(owner is not item for item in owners):
            owners.append(owner)
    
    
    
    
    for name, owner in sorted(_sys.modules.items()):
        if not (
            name == "renpy"
            or name.startswith("renpy.")
            or name == "store"
            or name.startswith("store.")
        ):
            continue
        if owner is not None and all(owner is not item for item in owners):
            owners.append(owner)

    if _REAL_MULTIPERSISTENT_ORIGINAL is None:
        candidates = []
        for owner in owners:
            try:
                candidate = vars(owner).get("MultiPersistent")
            except TypeError:
                continue
            if (
                callable(candidate)
                and candidate is not _host_multi_persistent
                and all(candidate is not item for item in candidates)
            ):
                candidates.append(candidate)
        rejecting = [
            candidate
            for candidate in candidates
            if _rejects_ios_multi_persistent(candidate)
        ]
        if not rejecting:
            return
        if len(rejecting) != 1:
            raise RuntimeError(
                "Ren'Py publishes conflicting iOS MultiPersistent implementations"
            )
        _REAL_MULTIPERSISTENT_ORIGINAL = rejecting[0]

    original = _REAL_MULTIPERSISTENT_ORIGINAL
    bound = False
    for owner in owners:
        try:
            namespace = vars(owner)
        except TypeError:
            continue
        for name, value in tuple(namespace.items()):
            if value is original or (
                name == "MultiPersistent"
                and value is _host_multi_persistent
            ):
                namespace[name] = _host_multi_persistent
                bound = True
    if not bound:
        raise RuntimeError("Ren'Py MultiPersistent aliases are unavailable")


def _prepare_ios_backup_blacklist(renpy):
    name_blacklist = getattr(renpy, "name_blacklist", None)
    if not isinstance(name_blacklist, set):
        raise RuntimeError("Ren'Py backup name blacklist has an unexpected shape")
    name_blacklist.update(_IOS_BACKUP_NAME_BLACKLIST)

    backup_blacklist = getattr(renpy, "backup_blacklist", None)
    if not isinstance(backup_blacklist, set):
        raise RuntimeError("Ren'Py backup module blacklist has an unexpected shape")
    if not isinstance(_REAL_PREIMPORT_MODULES, dict):
        raise RuntimeError("pre-import module baseline is unavailable")

def _project_desktop_script_platform(renpy):
    pass









    variants = (_os.environ.get("RENPY_VARIANT") or "").split()
    if "pc" not in variants or "mobile" in variants:
        return
    exports = getattr(renpy, "exports", None)
    if exports is not None and "mobile" in vars(exports):
        vars(exports)["mobile"] = False


def _install_ios_steam_guard(renpy):
    pass







    global _SESSION_IOS_STEAM_BINDING
    if not _is_mobile_host(renpy):
        return
    if _SESSION_IOS_STEAM_BINDING is not None:
        raise RuntimeError("iOS Steam guard is already active")
    owner = renpy.python
    original = owner.py_exec_bytecode

    def unavailable():
        return None

    inert_code = unavailable.__code__
    code_type = type(inert_code)

    def execute(bytecode, *args, **kwargs):
        filename = getattr(bytecode, "co_filename", "").replace("\\", "/")
        if filename.endswith("/common/00steam.rpy"):
            constants = bytecode.co_consts
            names = {value.co_name for value in constants if isinstance(value, code_type)}
            if "steam_preinit" in names and "steam_init" in names:
                replacements = []
                for value in constants:
                    if (isinstance(value, code_type)
                            and value.co_name in ("steam_preinit", "steam_init")
                            and not value.co_freevars):
                        metadata = dict(co_name=value.co_name,
                                        co_filename=value.co_filename,
                                        co_firstlineno=value.co_firstlineno)
                        
                        
                        if hasattr(value, "co_qualname"):
                            metadata["co_qualname"] = value.co_qualname
                        value = inert_code.replace(**metadata)
                    replacements.append(value)
                bytecode = bytecode.replace(co_consts=tuple(replacements))
        return original(bytecode, *args, **kwargs)

    owner.py_exec_bytecode = execute
    _SESSION_IOS_STEAM_BINDING = (owner, original, execute)


def _restore_ios_steam_guard():
    global _SESSION_IOS_STEAM_BINDING
    binding = _SESSION_IOS_STEAM_BINDING
    _SESSION_IOS_STEAM_BINDING = None
    if binding is not None:
        owner, original, wrapper = binding
        if owner.py_exec_bytecode is wrapper:
            owner.py_exec_bytecode = original


def _guarded_import_all():
    global _REAL_IMPORT_COUNT
    global _REAL_STATE

    renpy = _sys.modules.get("renpy")
    if renpy is None:
        _REAL_STATE = _REAL_POISONED
        raise RuntimeError("Ren'Py disappeared during import_all")

    if _REAL_STATE == _REAL_ARMED_FIRST:
        _REAL_STATE = _REAL_IMPORTING
        try:
            
            
            
            
            
            
            renpy.import_all = _REAL_ORIGINAL_IMPORT_ALL
            _prepare_ios_backup_blacklist(renpy)
            try:
                _run_initial_import_with_reusable_backup(
                    renpy,
                    _REAL_ORIGINAL_IMPORT_ALL,
                )
            finally:
                _arm_import_all_guard(renpy)
            _REAL_IMPORT_COUNT += 1
            if _REAL_IMPORT_COUNT != 1:
                raise RuntimeError("Ren'Py import_all executed more than once")
            _project_embedded_media_capabilities(renpy)
            _ensure_reusable_engine_backup(renpy)
            _capture_engine_baseline(renpy)
            
            
            
            _bind_host_platform_overrides(renpy)
            _bind_session_controls(renpy)
            _complete_startup_stage(_STARTUP_STAGE_FRAMEWORK)
            _enter_startup_stage(_STARTUP_STAGE_GAME_RESOURCES)
            _REAL_STATE = _REAL_ACTIVE
            return None
        except BaseException:
            _REAL_STATE = _REAL_POISONED
            raise

    if _REAL_STATE == _REAL_ARMED_REUSE:
        try:
            if _REAL_IMPORT_COUNT != 1:
                raise RuntimeError("Ren'Py import_all count is not exactly one")
            _project_embedded_media_capabilities(renpy)
            _validate_engine_baseline()
            _validate_pygame_baseline()
            _bind_session_controls(renpy)
            _complete_startup_stage(_STARTUP_STAGE_FRAMEWORK)
            _enter_startup_stage(_STARTUP_STAGE_GAME_RESOURCES)
            _REAL_STATE = _REAL_ACTIVE
            return None
        except BaseException:
            _REAL_STATE = _REAL_POISONED
            raise

    previous_state = _REAL_STATE
    _REAL_STATE = _REAL_POISONED
    raise RuntimeError(
        f"Ren'Py import_all called in invalid lifecycle state {previous_state!r}"
    )


def begin_real_session(log_root, configuration_flags, exact_release):
    global _REAL_STATE
    global _REAL_ORIGINAL_IMPORT_ALL
    global _REAL_RELOAD_ALL
    global _REAL_BASE_MAIN_MODULE
    global _REAL_PREIMPORT_MODULES
    global _SESSION_LOG_ROOT
    global _SESSION_EXACT_RELEASE
    global _SESSION_CONFIGURATION_FLAGS
    global _SESSION_STARTUP_MODE
    global _SESSION_FIRST_INTERACTION
    global _SESSION_FIRST_FRAME
    global _SESSION_OWNER_THREAD_ID
    global _PENDING_SAME_GAME_SESSION

    if (
        type(configuration_flags) is not int
        or configuration_flags < 0
        or configuration_flags & ~_CONFIGURATION_MASK
    ):
        _REAL_STATE = _REAL_POISONED
        raise RuntimeError("invalid Ren'Py session configuration flags")
    _SESSION_LOG_ROOT = log_root
    _SESSION_EXACT_RELEASE = exact_release
    _SESSION_CONFIGURATION_FLAGS = configuration_flags
    _SESSION_FIRST_INTERACTION = False
    _SESSION_FIRST_FRAME = False
    del _zs_recent_interactions[:]
    global _ZS_INTERACTION_STEP_COUNT
    _ZS_INTERACTION_STEP_COUNT = 0
    _unfreeze_session_gc()
    _SESSION_OWNER_THREAD_ID = _BASE_THREAD_GET_IDENT()
    _capture_native_startup_publisher()
    _reset_startup_stages()
    if _REAL_STATE != _REAL_READY:
        
        _PENDING_SAME_GAME_SESSION = None
    if _REAL_STATE == _REAL_COLD:
        _SESSION_STARTUP_MODE = _STARTUP_COLD
        _enter_startup_stage(_STARTUP_STAGE_FRAMEWORK, 12)
        
        
        _bind_host_url_overrides()
        _install_catalog_exact_version_module(exact_release)
        renpy = _importlib.import_module("renpy")
        original = getattr(renpy, "import_all", None)
        reload_all = getattr(renpy, "reload_all", None)
        if not callable(original) or not callable(reload_all):
            _REAL_STATE = _REAL_POISONED
            raise RuntimeError("Ren'Py lifecycle hooks are unavailable")
        _REAL_ORIGINAL_IMPORT_ALL = original
        _REAL_RELOAD_ALL = reload_all
        _REAL_BASE_MAIN_MODULE = getattr(renpy, "__main__", None)
        _REAL_PREIMPORT_MODULES = dict(_sys.modules)
        renpy.import_all = _guarded_import_all
        _REAL_STATE = _REAL_ARMED_FIRST
        return None

    if _REAL_STATE == _REAL_READY:
        _SESSION_STARTUP_MODE = _STARTUP_REUSED
        _enter_startup_stage(_STARTUP_STAGE_FRAMEWORK, 1)
        try:
            _bind_host_url_overrides()
            renpy = _REAL_CANONICAL_MODULES["renpy"]
            _validate_engine_baseline()
            _validate_pygame_baseline()
            _reassert_reset_dependencies(renpy)
            
            
            
            _restart_image_cache_for_reuse(renpy)
            _restore_same_game_session(renpy)
            _REAL_STATE = _REAL_ARMED_REUSE
            return None
        except BaseException:
            _REAL_STATE = _REAL_POISONED
            raise

    previous_state = _REAL_STATE
    _REAL_STATE = _REAL_POISONED
    raise RuntimeError(f"cannot begin Ren'Py session from state {previous_state!r}")


def _call_shutdown(errors, owner, name):
    function = getattr(owner, name, None)
    if not callable(function):
        return
    try:
        function()
    except Exception as exc:
        errors.append(f"{type(exc).__name__} during {name}: {exc}")


def _run_game_pygame_quit_callbacks():
    baseline = _REAL_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        raise RuntimeError("pygame retention baseline is unavailable")

    pygame = baseline["pygame"]
    callbacks = getattr(pygame, "quit_functions", None)
    if not isinstance(callbacks, list):
        raise RuntimeError("pygame quit callback registry changed shape")

    engine_callbacks = baseline["quit_function_values"]
    if len(callbacks) < len(engine_callbacks) or any(
        callbacks[index] is not expected
        for index, expected in enumerate(engine_callbacks)
    ):
        raise RuntimeError("pygame engine quit callbacks changed")

    
    
    
    for callback in tuple(callbacks[len(engine_callbacks):]):
        try:
            callback()
        except Exception:
            
            pass


def _best_effort_shutdown(errors, require_native_media_cleanup):
    renpy = _sys.modules.get("renpy")
    if renpy is None:
        return

    
    
    try:
        if _REAL_NATIVE_STOP_SPEECH is None:
            if require_native_media_cleanup:
                raise RuntimeError("native Ren'Py speech stop is unavailable")
        elif _REAL_NATIVE_STOP_SPEECH() is not True:
            raise RuntimeError("native Ren'Py speech stop was rejected")
    except Exception as exc:
        errors.append(f"{type(exc).__name__} during native speech stop: {exc}")
    _call_shutdown(errors, getattr(getattr(renpy, "audio", None), "audio", None), "quit")
    try:
        if _REAL_NATIVE_MEDIA_CLEANUP is None:
            if require_native_media_cleanup:
                raise RuntimeError("native Ren'Py media cleanup is unavailable")
        else:
            _REAL_NATIVE_MEDIA_CLEANUP()
    except Exception as exc:
        errors.append(f"{type(exc).__name__} during native media cleanup: {exc}")
    _call_shutdown(
        errors,
        getattr(getattr(getattr(renpy, "display", None), "im", None), "cache", None),
        "quit",
    )
    _call_shutdown(errors, getattr(getattr(renpy, "display", None), "draw", None), "quit")
    repair_pygame = globals().get("_restore_pygame_sys_modules_if_mutated")
    if repair_pygame is not None:
        repair_pygame()
    pygame = _canonical_pygame(renpy)
    if _REAL_PYGAME_BASELINE is not None:
        if pygame is not _REAL_PYGAME_BASELINE.get("pygame"):
            errors.append("canonical pygame module identity changed")
        else:
            _shutdown_retained_pygame(errors)
    else:
        _call_shutdown(errors, pygame, "quit")

        pygame_display = getattr(pygame, "display", None)
        try:
            get_init = getattr(pygame_display, "get_init", None)
            get_surface = getattr(pygame_display, "get_surface", None)
            if callable(get_init) and get_init():
                errors.append("renpy.pygame display remained initialized after quit")
            if callable(get_surface) and get_surface() is not None:
                errors.append("renpy.pygame window surface survived quit")
        except Exception as exc:
            errors.append(
                f"could not validate pygame window teardown: {type(exc).__name__}: {exc}"
            )

    _call_shutdown(errors, _renpy_importer_owner(renpy), "quit_importer")
    _call_shutdown(errors, getattr(renpy, "savelocation", None), "quit")


def _close_log_handles(renpy, errors):
    log_module = getattr(renpy, "log", None)
    cache = getattr(log_module, "log_cache", None)
    if cache is None:
        return
    if not isinstance(cache, dict):
        errors.append("Ren'Py log cache has an unexpected shape")
        return
    protected = {
        getattr(log_module, "real_stdout", None),
        getattr(log_module, "real_stderr", None),
        _BASE_STDOUT,
        _BASE_STDERR,
    }
    for log_object in tuple(cache.values()):
        handle = getattr(log_object, "file", None)
        if handle in protected or handle is None or handle is False:
            continue
        try:
            handle.flush()
            handle.close()
            log_object.file = None
        except Exception as exc:
            errors.append(f"could not close Ren'Py log handle: {type(exc).__name__}: {exc}")


def _clear_container(owner, name, accepted_types=(dict, list, set)):
    value = getattr(owner, name, None)
    if not isinstance(value, accepted_types):
        raise RuntimeError(f"Ren'Py state container has an unexpected shape: {name}")
    value.clear()



def _compile_cache_state(renpy, contract):
    owner, cache_type, cache, class_bindings, method_codes, bases, mro = contract
    if (getattr(renpy, "python", None) is not owner or
            _sys.modules.get("renpy.python") is not owner or
            vars(owner).get("CompileCache") is not cache_type or
            vars(owner).get("compile_cache") is not cache or
            type(cache) is not cache_type or
            cache_type.__bases__ != bases or cache_type.__mro__ != mro):
        raise RuntimeError("Ren'Py compile-cache owner changed identity")
    namespace = vars(cache_type)
    if (set(namespace) != {name for name, _ in class_bindings} or
            any(namespace[name] is not value for name, value in class_bindings) or
            any(function.__code__ is not code for function, code in method_codes)):
        raise RuntimeError("Ren'Py compile-cache class implementation changed")
    fields = (
        "old_compile_cache", "new_compile_cache",
        "old_bytecode_cache", "new_bytecode_cache", "warnings",
    )
    state = vars(cache)
    if (set(state) != set(fields) | {"bytecode_dirty"} or
            any(type(state[name]) is not dict for name in fields) or
            len({id(state[name]) for name in fields}) != len(fields) or
            type(state["bytecode_dirty"]) is not bool):
        raise RuntimeError("Ren'Py compile-cache state has an unexpected shape")
    return state, fields


def _capture_compile_cache_contract(renpy, module):
    pass
    global _REAL_COMPILE_CACHE_CONTRACT
    namespace = vars(module)
    if "CompileCache" not in namespace and "compile_cache" not in namespace:
        return
    if (type(module) is not _types.ModuleType or
            namespace.get("__name__") != "renpy.python" or
            "py_compile_cache" in namespace or "old_py_compile_cache" in namespace):
        raise RuntimeError("Ren'Py compile-cache module has an unexpected shape")
    cache_type = namespace.get("CompileCache")
    if (type(cache_type) is not type or
            vars(cache_type).get("__module__") != "renpy.python" or
            getattr(cache_type, "__qualname__", None) != "CompileCache" or
            cache_type.__bases__ != (object,) or
            cache_type.__mro__ != (cache_type, object)):
        raise RuntimeError("Ren'Py compile-cache type has an unexpected identity")
    methods = tuple(vars(cache_type).get(name) for name in
                    ("__init__", "reload", "get", "put", "load", "save"))
    if any(type(function) is not _types.FunctionType for function in methods):
        raise RuntimeError("Ren'Py compile-cache source methods are unavailable")
    contract = (
        module, cache_type, namespace.get("compile_cache"),
        tuple(vars(cache_type).items()),
        tuple((function, function.__code__) for function in methods),
        cache_type.__bases__, cache_type.__mro__,
    )
    _compile_cache_state(renpy, contract)
    if _REAL_COMPILE_CACHE_CONTRACT is not None:
        _compile_cache_state(renpy, _REAL_COMPILE_CACHE_CONTRACT)
        contract = _REAL_COMPILE_CACHE_CONTRACT
    key = ("renpy.python", "compile_cache")
    expected = _REAL_BACKUP_EXCLUDED_BINDINGS.get(key)
    if expected is not None and expected is not contract[2]:
        raise RuntimeError("Ren'Py compile-cache protected binding conflicts")
    _REAL_COMPILE_CACHE_CONTRACT = contract
    _REAL_BACKUP_EXCLUDED_BINDINGS[key] = contract[2]
    renpy.name_blacklist.add("renpy.python.compile_cache")


def _clear_session_compile_caches(renpy):
    
    
    
    if _REAL_COMPILE_CACHE_CONTRACT is not None:
        return
    _clear_container(renpy.python, "py_compile_cache", (dict,))
    _clear_container(renpy.python, "old_py_compile_cache", (dict,))


def _clear_cross_game_state(renpy):
    global _SESSION_LOG_ROOT
    global _SESSION_CONFIGURATION_FLAGS
    global _SESSION_STARTUP_MODE
    global _SESSION_FIRST_INTERACTION
    global _SESSION_FIRST_FRAME
    global _SESSION_PENDING_RUNTIME_EXCEPTION
    global _SESSION_OWNER_THREAD_ID

    if not isinstance(renpy.session, dict):
        raise RuntimeError("Ren'Py session registry is not a dict")
    renpy.session.clear()
    _SESSION_OWNER_THREAD_ID = None
    renpy.__main__ = _REAL_BASE_MAIN_MODULE

    config = renpy.config
    for name in ("basedir", "gamedir", "savedir", "logdir", "commondir"):
        setattr(config, name, None)
    _clear_container(config, "searchpath", (list,))
    _clear_container(config, "archives", (list,))
    _clear_container(config, "reload_modules", (list,))
    _clear_container(config, "periodic_callbacks", (list,))
    _clear_container(config, "interact_callbacks", (list,))
    config.screenshot_pattern = None

    game = renpy.game
    for name in (
        "basepath",
        "args",
        "script",
        "interface",
        "log",
        "style",
    ):
        setattr(game, name, None)
    _clear_container(game, "contexts", (list,))
    _clear_container(game, "seen_session", (dict,))
    game.seen_translates_count = 0
    game.new_translates_count = 0

    python_module = renpy.python
    _clear_session_compile_caches(renpy)
    python_module.clean_store_backup = None

    store_dicts = python_module.store_dicts
    store_modules = python_module.store_modules
    initialized = python_module.initialized_store_dicts
    if not isinstance(store_dicts, dict) or not isinstance(store_modules, dict) or not isinstance(initialized, set):
        raise RuntimeError("Ren'Py store registry changed shape")
    for name in tuple(store_dicts):
        if name not in _REAL_BASE_STORE_DICTS:
            store_dicts.pop(name, None)
    for name in tuple(store_modules):
        if name not in _REAL_BASE_STORE_MODULES:
            store_modules.pop(name, None)
    initialized.intersection_update(_REAL_BASE_STORE_INITIALIZED)
    if set(store_dicts) != set(_REAL_BASE_STORE_DICTS) or any(
        store_dicts[name] is not expected
        for name, expected in _REAL_BASE_STORE_DICTS.items()
    ):
        raise RuntimeError("Ren'Py baseline store-dict identities changed")
    if set(store_modules) != set(_REAL_BASE_STORE_MODULES) or any(
        store_modules[name] is not expected
        for name, expected in _REAL_BASE_STORE_MODULES.items()
    ):
        raise RuntimeError("Ren'Py baseline store-module identities changed")
    if frozenset(initialized) != _REAL_BASE_STORE_INITIALIZED:
        raise RuntimeError("Ren'Py initialized-store registry did not reset")

    persistent_module = renpy.persistent
    _clear_container(persistent_module, "backup", (dict,))
    persistent_namespace = vars(persistent_module)
    mp_registries = []
    for name in ("MP_instances", "save_MP_instances"):
        if name not in persistent_namespace:
            continue
        registry = persistent_namespace[name]
        if not callable(getattr(registry, "clear", None)):
            raise RuntimeError(
                "Ren'Py multi-persistent registry changed shape: " + name
            )
        if not any(registry is existing for existing in mp_registries):
            mp_registries.append(registry)
    if not mp_registries:
        raise RuntimeError("Ren'Py multi-persistent registry is unavailable")
    for registry in mp_registries:
        registry.clear()

    log_module = renpy.log
    log_module.log_file = None
    cache = getattr(log_module, "log_cache", None)
    if not isinstance(cache, dict):
        raise RuntimeError("Ren'Py log cache changed shape")
    for log_object in cache.values():
        if hasattr(log_object, "file"):
            log_object.file = getattr(log_module, "real_stdout", None) if _is_mobile_host(renpy) else None

    loader = renpy.loader
    for name, accepted in (
        ("archives", (list,)),
        ("lower_map", (dict,)),
        ("common_files", (list,)),
        ("game_files", (list,)),
        ("loadable_cache", (dict,)),
        ("hash_cache", (dict,)),
        ("remote_files", (dict,)),
    ):
        _clear_container(loader, name, accepted)
    loader_namespace = vars(loader)
    for name, accepted in (
        ("arc_files", (list,)),
        ("tree", (dict,)),
        ("common_seen", (set,)),
    ):
        
        
        if name in loader_namespace:
            _clear_container(loader, name, accepted)
    if getattr(loader, "auto_thread", None) is not None:
        raise RuntimeError("Ren'Py loader thread survived reset")

    root_store = _REAL_BASE_STORE_MODULES.get("store")
    if root_store is None or _sys.modules.get("store") is not root_store:
        raise RuntimeError("root store module identity changed")
    if _sys.modules.get("renpy.store") is not root_store or renpy.store is not root_store:
        raise RuntimeError("Ren'Py store alias changed")
    if getattr(renpy.exports, "store", None) is not root_store:
        raise RuntimeError("Ren'Py exports.store alias changed")
    _SESSION_LOG_ROOT = None
    _SESSION_CONFIGURATION_FLAGS = 0
    _SESSION_STARTUP_MODE = 0
    _SESSION_FIRST_INTERACTION = False
    _SESSION_FIRST_FRAME = False
    del _zs_recent_interactions[:]
    global _ZS_INTERACTION_STEP_COUNT
    _ZS_INTERACTION_STEP_COUNT = 0
    _unfreeze_session_gc()
    _SESSION_PENDING_RUNTIME_EXCEPTION = None


def _remove_transient_modules():
    retained_module_aliases = (
        dict(_REAL_PYGAME_BASELINE["retained_module_aliases"])
        if isinstance(_REAL_PYGAME_BASELINE, dict)
        else {}
    )
    for name in sorted(tuple(_sys.modules), key=lambda value: (value.count("."), value), reverse=True):
        module = _sys.modules.get(name)
        if module is None:
            continue
        expected_alias = retained_module_aliases.get(name)
        if expected_alias is not None:
            if module is not expected_alias:
                raise RuntimeError(
                    f"retained pygame module alias changed during removal: {name}"
                )
            continue
        expected = _REAL_CANONICAL_MODULES.get(name)
        if expected is not None:
            if module is not expected:
                raise RuntimeError(f"canonical module changed during removal: {name}")
            continue
        expected_parent = _REAL_PARENT_MODULES.get(name)
        if expected_parent is not None:
            
            
            
            
            
            if module is not expected_parent:
                raise RuntimeError(
                    f"canonical module parent changed during removal: {name}"
                )
            continue
        if (
            name in _BASE_MODULES
            or name in _RESTRICTED_MODULE_NAMES
            or _is_process_native_module(name, module)
        ):
            continue
        _detach_parent_binding(name, module)
        _sys.modules.pop(name, None)


def _await_transient_threads(errors):
    deadline = _BASE_MONOTONIC() + _TRANSIENT_THREAD_QUIESCE_SECONDS
    current_ident = _BASE_THREAD_GET_IDENT()

    while True:
        live_frame_ids = frozenset(_sys._current_frames()) - _BASE_THREAD_IDS
        live_frame_ids = frozenset(
            identifier
            for identifier in live_frame_ids
            if identifier != current_ident
        )
        if not live_frame_ids:
            return

        remaining = deadline - _BASE_MONOTONIC()
        if remaining <= 0:
            break

        joinable = [
            thread
            for thread in _BASE_THREAD_ENUMERATE()
            if thread.ident in live_frame_ids and thread.ident != current_ident
        ]
        if joinable:
            
            
            
            slice_seconds = min(0.05, remaining / max(1, len(joinable)))
            for thread in joinable:
                try:
                    _BASE_THREAD_JOIN(thread, slice_seconds)
                except RuntimeError:
                    
                    
                    
                    pass
        else:
            
            
            _BASE_SLEEP(min(0.01, remaining))

    current_threads = {
        thread.ident: thread.name
        for thread in _BASE_THREAD_ENUMERATE()
    }
    leaked_thread_ids = frozenset(_sys._current_frames()) - _BASE_THREAD_IDS
    leaked_thread_ids = frozenset(
        identifier
        for identifier in leaked_thread_ids
        if identifier != current_ident
    )
    if leaked_thread_ids:
        descriptions = [
            current_threads.get(identifier, f"unregistered-{identifier}")
            for identifier in sorted(leaked_thread_ids)
        ]
        errors.append("live Python threads: " + ", ".join(descriptions))


def _engine_rebind_session_is_dormant():
    return not (
        _SESSION_LOG_ROOT is not None
        or _SESSION_EXACT_RELEASE is not None
        or _SESSION_CONFIGURATION_FLAGS != 0
        or _SESSION_STARTUP_MODE != 0
        or _SESSION_FIRST_INTERACTION
        or _SESSION_FIRST_FRAME
        or _SESSION_STARTUP_STAGE != 0
        or _SESSION_STARTUP_PROBE is not None
        or _SESSION_STARTUP_INITCODE is not None
        or _SESSION_DRAW_SCREEN_OWNER is not None
        or _SESSION_DRAW_SCREEN_ORIGINAL is not None
        or _SESSION_DRAW_SCREEN_WRAPPER is not None
        or _SESSION_FRAME_FLIP_BINDING is not None
        or _SESSION_FULLSCREEN_GUARD is not None
        or _SESSION_SCREENSHOT_OWNER is not None
        or _SESSION_SCREENSHOT_ORIGINAL is not None
        or _SESSION_SCREENSHOT_WRAPPER is not None
        or _SESSION_QUIT_EVENT_OWNER is not None
        or _SESSION_QUIT_EVENT_ORIGINAL is not None
        or _SESSION_QUIT_EVENT_WRAPPER is not None
        or _SESSION_RELAUNCH_BINDING is not None
        or _SESSION_OWNER_THREAD_ID is not None
        or _SESSION_PENDING_RUNTIME_EXCEPTION is not None
    )


def _restore_controller_process_surface(meta_path, builtins_baseline):
    _sys.settrace(None)
    _sys.setprofile(None)
    _sys.path[:] = _BASE_PATH
    _sys.argv[:] = _BASE_ARGV
    _sys.meta_path[:] = meta_path
    _sys.path_hooks[:] = _BASE_PATH_HOOKS
    _sys.path_importer_cache.clear()
    _sys.excepthook = _BASE_EXCEPThOOK
    _sys.displayhook = _BASE_DISPLAYHOOK
    _sys.stdin = _BASE_STDIN
    _sys.stdout = _BASE_STDOUT
    _sys.stderr = _BASE_STDERR
    _sys.pycache_prefix = _BASE_PYCACHE_PREFIX
    _sys.dont_write_bytecode = _BASE_DONT_WRITE_BYTECODE
    _tempfile.tempdir = _BASE_TEMPDIR
    _warnings.filters[:] = _BASE_WARNINGS

    current_builtins = vars(_builtins)
    for name in tuple(current_builtins):
        if name not in builtins_baseline:
            current_builtins.pop(name, None)
    current_builtins.update(builtins_baseline)


def _publish_native_capabilities_for_next_controller(errors):
    pass
    native_control = _REAL_NATIVE_CONTROL
    if native_control is None:
        native_control = _sys.modules.get("_zs_renpy_native_control")
    native_capabilities = {
        "_initialize_selected_native_module": _SELECTED_NATIVE_INITIALIZER,
        "_exec_selected_native_module": _SELECTED_NATIVE_EXECUTOR,
        "_selected_native_module_available": _SELECTED_NATIVE_MEMBERSHIP,
        "_cleanup_media": _REAL_NATIVE_MEDIA_CLEANUP,
        "_publish_interaction_state": _REAL_NATIVE_PUBLISH_INTERACTION_STATE,
        "_notify_skip_blocked_by_unread":
            _REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD,
        "_publish_startup_progress":
            _REAL_NATIVE_PUBLISH_STARTUP_PROGRESS,
        "_publish_runtime_exception":
            _REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION,
        "_publish_frame_viewport": _FRAME_VIEWPORT_PUBLISHER,
    }
    native_capabilities = {
        name: value
        for name, value in native_capabilities.items()
        if value is not None
    }
    if native_control is not None:
        if not _is_process_native_module(
            "_zs_renpy_native_control", native_control
        ):
            errors.append(
                "native Ren'Py control lost process-owned identity during rebind"
            )
        elif any(not callable(value) for value in native_capabilities.values()):
            errors.append(
                "native Ren'Py control capability was unavailable during rebind"
            )
        else:
            _sys.modules["_zs_renpy_native_control"] = native_control
            vars(native_control).update(native_capabilities)

    if _REAL_NATIVE_PLATFORM is not None:
        native_platform = _REAL_NATIVE_PLATFORM
        platform_capabilities = {
            "open_url": _REAL_NATIVE_OPEN_URL,
            "speak": _REAL_NATIVE_SPEAK,
            "stop_speech": _REAL_NATIVE_STOP_SPEECH,
            "AppleTTS": _REAL_NATIVE_APPLE_TTS,
        }
        if not _is_process_native_module(
            "_zs_renpy_platform", native_platform
        ):
            errors.append(
                "native Ren'Py platform lost process-owned identity during rebind"
            )
        elif (
            not callable(_REAL_NATIVE_OPEN_URL)
            or not callable(_REAL_NATIVE_SPEAK)
            or not callable(_REAL_NATIVE_STOP_SPEECH)
            or not isinstance(_REAL_NATIVE_APPLE_TTS, type)
        ):
            errors.append(
                "native Ren'Py platform capability was unavailable during rebind"
            )
        else:
            _sys.modules["_zs_renpy_platform"] = native_platform
            vars(native_platform).update(platform_capabilities)


def _hide_native_capabilities_after_controller_resume(errors):
    native_control = _REAL_NATIVE_CONTROL
    if native_control is None:
        native_control = _sys.modules.get("_zs_renpy_native_control")
    if native_control is None:
        return
    expected = {
        "_initialize_selected_native_module": _SELECTED_NATIVE_INITIALIZER,
        "_exec_selected_native_module": _SELECTED_NATIVE_EXECUTOR,
        "_selected_native_module_available": _SELECTED_NATIVE_MEMBERSHIP,
        "_cleanup_media": _REAL_NATIVE_MEDIA_CLEANUP,
        "_publish_interaction_state": _REAL_NATIVE_PUBLISH_INTERACTION_STATE,
        "_notify_skip_blocked_by_unread":
            _REAL_NATIVE_NOTIFY_SKIP_BLOCKED_BY_UNREAD,
        "_publish_startup_progress":
            _REAL_NATIVE_PUBLISH_STARTUP_PROGRESS,
        "_publish_runtime_exception":
            _REAL_NATIVE_PUBLISH_RUNTIME_EXCEPTION,
        "_publish_frame_viewport": _FRAME_VIEWPORT_PUBLISHER,
    }
    namespace = vars(native_control)
    for name, callable_value in expected.items():
        published = namespace.get(name)
        if callable_value is None:
            continue
        if published is not None and published is not callable_value:
            errors.append(
                f"native Ren'Py capability changed identity during resume: {name}"
            )
            continue
        namespace.pop(name, None)


def suspend_engine_graph():
    pass







    global _REAL_RESUME_STATE
    global _REAL_STATE

    errors = []
    if _REAL_STATE not in (_REAL_COLD, _REAL_READY):
        return (
            "exact engine suspension requested while lifecycle state is "
            f"{_REAL_STATE!r}",
        )
    if not _engine_rebind_session_is_dormant():
        return ("exact engine suspension found live session-owned state",)

    resume_state = _REAL_STATE
    if _REAL_STATE == _REAL_READY:
        try:
            _validate_engine_baseline()
            _validate_pygame_baseline()
        except Exception as exc:
            errors.append(
                f"{type(exc).__name__} before exact engine suspension: {exc}"
            )
    _wake_session_threads_for_teardown()
    _await_transient_threads(errors)
    _restore_session_thread_guards()
    if errors:
        _REAL_STATE = _REAL_POISONED
        return tuple(errors)

    _REAL_STATE = _REAL_DORMANT
    _REAL_RESUME_STATE = resume_state
    _restore_controller_process_surface(_BASE_META_PATH, _BASE_BUILTINS)

    def purge_nonbaseline_modules():
        for name in sorted(
            tuple(_sys.modules),
            key=lambda value: (value.count("."), value),
            reverse=True,
        ):
            module = _sys.modules.get(name)
            if (
                name == __name__
                or name in _BASE_MODULE_OBJECTS
                or name in _RESTRICTED_MODULE_NAMES
                or (
                    _is_process_native_module(name, module)
                    and not _is_exact_engine_native_module(name, module)
                )
            ):
                continue
            if module is not None:
                _detach_parent_binding(name, module)
            _sys.modules.pop(name, None)
        for name, module in _BASE_MODULE_OBJECTS.items():
            if name != __name__:
                _sys.modules[name] = module

    purge_nonbaseline_modules()
    clear_atexit = getattr(_atexit, "_clear", None)
    if clear_atexit is not None:
        clear_atexit()
    _importlib.invalidate_caches()
    _unfreeze_session_gc()
    _gc.collect()
    _gc.collect()
    resurrected = tuple(
        sorted(name for name in _sys.modules if _engine_module_name(name))
    )
    if resurrected:
        errors.append(
            "exact engine modules were resurrected during suspension: "
            + ", ".join(resurrected[:16])
        )
    purge_nonbaseline_modules()
    _wake_session_threads_for_teardown()
    _await_transient_threads(errors)
    _restore_session_thread_guards()

    
    
    
    for name in sorted(
        _RESTRICTED_MODULE_NAMES,
        key=lambda value: (value.count("."), value),
        reverse=True,
    ):
        module = _sys.modules.get(name)
        if module is not None:
            _detach_parent_binding(name, module)
        _sys.modules.pop(name, None)
    _gc.collect()
    purge_nonbaseline_modules()
    _gc.collect()
    purge_nonbaseline_modules()

    final_survivors = tuple(
        sorted(
            name
            for name, module in _sys.modules.items()
            if (
                name != __name__
                and name not in _BASE_MODULE_OBJECTS
                and not (
                    _is_process_native_module(name, module)
                    and not _is_exact_engine_native_module(name, module)
                )
            )
        )
    )
    if final_survivors:
        errors.append(
            "non-substrate modules survived exact engine suspension: "
            + ", ".join(final_survivors[:16])
        )

    _publish_native_capabilities_for_next_controller(errors)
    _sys.modules[__name__] = _CONTROL_MODULE
    if errors:
        _REAL_STATE = _REAL_POISONED
    return tuple(errors)


def resume_engine_graph():
    pass
    global _REAL_RESUME_STATE
    global _REAL_STATE

    errors = []
    if _REAL_STATE != _REAL_DORMANT:
        return (
            "exact engine resume requested while lifecycle state is "
            f"{_REAL_STATE!r}",
        )
    if _REAL_RESUME_STATE not in (_REAL_COLD, _REAL_READY):
        _REAL_STATE = _REAL_POISONED
        return ("exact engine resume state is unavailable",)
    if not _engine_rebind_session_is_dormant():
        _REAL_STATE = _REAL_POISONED
        return ("exact engine resume found live session-owned state",)

    
    foreign_engine_modules = tuple(
        sorted(
            name
            for name, module in _sys.modules.items()
            if (
                _engine_module_name(name)
                and _REAL_CANONICAL_MODULES.get(name) is not module
            )
        )
    )
    if foreign_engine_modules:
        _REAL_STATE = _REAL_POISONED
        return (
            "foreign exact engine modules were present during resume: "
            + ", ".join(foreign_engine_modules[:16]),
        )

    resume_state = _REAL_RESUME_STATE
    builtins_baseline = (
        _REAL_ENGINE_BUILTINS
        if resume_state == _REAL_READY
        else _BASE_BUILTINS
    )
    meta_path = (
        _REAL_ENGINE_META_PATH
        if resume_state == _REAL_READY and _REAL_ENGINE_META_PATH
        else _BASE_META_PATH
    )
    _restore_controller_process_surface(meta_path, builtins_baseline)

    for name, module in sorted(
        _REAL_CANONICAL_MODULES.items(),
        key=lambda item: (item[0].count("."), item[0]),
    ):
        current = _sys.modules.get(name)
        if (
            current is not None
            and current is not module
            and not (
                _is_process_native_module(name, current)
                and not _is_exact_engine_native_module(name, current)
            )
        ):
            errors.append(
                f"module identity conflict during exact engine resume: {name}"
            )
            continue
        _sys.modules[name] = module
    for record in _REAL_SELECTED_NATIVE_MODULE_NAMESPACES:
        try:
            _restore_module_namespace(record)
        except Exception as exc:
            errors.append(
                "could not restore selected native module namespace: "
                f"{type(exc).__name__}: {exc}"
            )
    try:
        _restore_backup_excluded_bindings()
    except Exception as exc:
        errors.append(
            "could not restore backup-excluded engine bindings: "
            f"{type(exc).__name__}: {exc}"
        )
    for name, module in _REAL_PARENT_MODULES.items():
        current = _sys.modules.get(name)
        if current is not None and current is not module:
            errors.append(
                f"parent identity conflict during exact engine resume: {name}"
            )
            continue
        _sys.modules[name] = module
    for (parent_name, child_name), module in _REAL_PARENT_BINDINGS.items():
        parent = _sys.modules.get(parent_name)
        if parent is None:
            errors.append(
                f"parent missing during exact engine resume: {parent_name}"
            )
            continue
        _parent_module_namespace(parent)[child_name] = module

    for name, module in _SESSION_RESTRICTED_MODULES.items():
        _sys.modules[name] = module
    for (parent_name, child_name), module in (
        _SESSION_RESTRICTED_BINDINGS.items()
    ):
        parent = _sys.modules.get(parent_name)
        if parent is not None:
            _parent_module_namespace(parent)[child_name] = module

    if resume_state == _REAL_READY:
        try:
            
            
            
            
            
            
            _restore_pygame_bindings_and_registries()
            _restore_pygame_value_state()
        except Exception as exc:
            errors.append(
                "could not restore pygame controller baseline during resume: "
                f"{type(exc).__name__}: {exc}"
            )

    _hide_native_capabilities_after_controller_resume(errors)
    _importlib.invalidate_caches()
    _REAL_STATE = resume_state if not errors else _REAL_POISONED
    _REAL_RESUME_STATE = None
    if not errors and _REAL_STATE == _REAL_READY:
        try:
            _validate_engine_baseline()
            _validate_pygame_baseline()
        except Exception as exc:
            errors.append(
                f"{type(exc).__name__} after exact engine resume: {exc}"
            )
            _REAL_STATE = _REAL_POISONED
    _sys.modules[__name__] = _CONTROL_MODULE
    return tuple(errors)


def _reset_real_session(errors):
    global _REAL_STATE
    global _SESSION_EXACT_RELEASE

    try:
        globals().get("_zs_game_patches_close", lambda: None)()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during game patch restore: {exc}"
        )
    try:
        _restore_ios_steam_guard()
        _restore_preframe_screenshot_guard()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during screenshot guard restore: {exc}"
        )
    try:
        _restore_renderer_info_startup()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during renderer info restore: {exc}"
        )
    try:
        _restore_first_draw_probe()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during first-draw probe restore: {exc}"
        )
    try:
        _restore_startup_stage_probe()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during startup stage probe restore: {exc}"
        )
    try:
        _restore_script_load_failure_reasons()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during script load reason restore: {exc}"
        )
    try:
        _restore_tagged_rpyc_reader()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during tagged rpyc reader restore: {exc}"
        )
    try:
        _restore_archived_script_shadowing()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during archived script shadowing restore: {exc}"
        )
    try:
        _restore_session_runtime_compat()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during session runtime compat restore: {exc}"
        )
    try:
        _restore_parse_error_reports()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during parse error report restore: {exc}"
        )
    try:
        _restore_fault_snapshot_reports()
    except Exception as exc:
        errors.append(
            "%s during fault snapshot report restore: %s" % (type(exc).__name__, exc)
        )
    try:
        _restore_foreign_save_reasons()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during foreign save reason restore: {exc}"
        )
    try:
        _restore_archive_index_failure_reasons()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during archive index reason restore: {exc}"
        )
    try:
        _restore_unknown_config_reasons()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during unknown config reason restore: {exc}"
        )
    try:
        _restore_modified_engine_reasons()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during modified engine reason restore: {exc}"
        )
    try:
        _restore_unread_skip_gate()
        _restore_host_quit_event()
        _restore_icloud_persistent_merge()
        _restore_host_relaunch()
        _restore_utter_restart_bridge()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during host quit-event restore: {exc}"
        )
    try:
        _restore_ios_resize_texture_guard()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during resize texture guard restore: {exc}"
        )
    try:
        _restore_ios_fullscreen_guard()
    except Exception as exc:
        errors.append(
            f"{type(exc).__name__} during fullscreen guard restore: {exc}"
        )
    _SESSION_EXACT_RELEASE = None

    if _REAL_STATE != _REAL_ACTIVE:
        _REAL_STATE = _REAL_POISONED
        errors.append("Ren'Py did not reach an active post-import lifecycle state")
        return

    _REAL_STATE = _REAL_RESETTING
    renpy = _sys.modules.get("renpy")
    shutdown_attempted = False
    try:
        _adopt_process_native_modules()
        
        
        
        
        _unwrap_game_reload_all(renpy)
        _restore_pygame_sys_modules_if_mutated()
        _validate_engine_baseline(include_selected_native_modules=False)
        _run_game_pygame_quit_callbacks()
        _shutdown_current_image_cache(renpy)
        _restore_renpy_top(renpy)
        
        
        _close_log_handles(renpy, errors)
        _restore_pygame_bindings_and_registries()
        _restore_backup_excluded_bindings()
        _reassert_reset_dependencies(renpy)
        _close_log_handles(renpy, errors)
        
        
        renpy.config.reload_modules = []
        renpy_namespace = vars(renpy)
        has_mobile_capability = "mobile" in renpy_namespace
        mobile_capability = renpy_namespace.get("mobile")
        try:
            if has_mobile_capability:
                renpy.mobile = False
            _run_reload_with_dormant_owners(renpy)
        finally:
            if has_mobile_capability:
                renpy.mobile = mobile_capability
                exports = getattr(renpy, "exports", None)
                if exports is not None and "mobile" in vars(exports):
                    vars(exports)["mobile"] = mobile_capability
            
            
            
            
            _arm_import_all_guard(renpy)
            _bind_host_platform_overrides(renpy)
            _bind_host_url_overrides()
            _project_embedded_media_capabilities(renpy)
            _restore_backup_excluded_bindings()
        shutdown_attempted = True
        _best_effort_shutdown(errors, require_native_media_cleanup=True)
        try:
            _restore_selected_native_module_namespaces()
            _restore_backup_excluded_bindings()
        except Exception as exc:
            errors.append(
                "could not restore selected native controller state: "
                f"{type(exc).__name__}: {exc}"
            )
        if errors:
            raise RuntimeError(errors[0])
        _validate_engine_baseline()
        _restore_renpy_top(renpy)
        _clear_cross_game_state(renpy)
        _remove_transient_modules()
        _validate_engine_baseline()
        _REAL_STATE = _REAL_READY
    except BaseException as exc:
        _REAL_STATE = _REAL_POISONED
        message = f"{type(exc).__name__} during Ren'Py reset: {exc}"
        if message not in errors:
            errors.append(message)
    finally:
        if not shutdown_attempted:
            _best_effort_shutdown(errors, require_native_media_cleanup=True)


def _install_site_builtins():
    pass









    site = _importlib.import_module("site")
    for name, install in (
            ("quit", site.setquit), ("copyright", site.setcopyright), ("help", site.sethelper)):
        if not hasattr(_builtins, name):
            install()


def _resolve_case_insensitive_in_root(root, rel_path):
    pass
    parts = [part for part in rel_path.replace("\\", "/").split("/") if part and part != "."]
    if not parts or any(part == ".." for part in parts):
        return None
    current = root
    for segment in parts:
        exact = _os.path.join(current, segment)
        if _os.path.lexists(exact):
            current = exact
            continue
        try:
            entries = _os.listdir(current)
        except OSError:
            return None
        target = segment.lower()
        matched = None
        for entry in entries:
            if entry.lower() == target:
                matched = entry
                break
        if matched is None:
            return None
        current = _os.path.join(current, matched)
    return current


def _game_relative_open(file, *args, **kwargs):
    pass












    root = _SESSION_GAME_ROOT
    rel_text = None
    remapped_from_root = False
    if root is not None and isinstance(file, (str, bytes, _os.PathLike)):
        path = _os.fspath(file)
        if path and not _os.path.isabs(path):
            if isinstance(path, str):
                rel_text = path
            file = _os.path.join(_os.fsencode(root) if isinstance(path, bytes) else root, path)
        elif path and isinstance(path, str) and _os.path.isabs(path):
            try:
                cwd_is_root = _os.getcwd() == "/"
            except Exception:
                cwd_is_root = False
            if cwd_is_root and not path.startswith(root.rstrip("/") + "/") and path != root:
                stripped = path.lstrip("/")
                top = stripped.split("/", 1)[0] if stripped else ""
                _os_roots = (
                    "System", "usr", "bin", "sbin", "lib", "etc", "var",
                    "private", "tmp", "dev", "proc", "sys", "data", "storage",
                    "sdcard", "mnt", "apex", "vendor", "product", "Users",
                    "Applications", "Library", "Volumes", "cores", "opt",
                )
                if top and top not in _os_roots:
                    rel_text = stripped
                    remapped_from_root = True
                    file = _os.path.join(root, stripped)
    mode = args[0] if args else kwargs.get("mode", "r")
    is_write = isinstance(mode, str) and any(ch in mode for ch in ("w", "a", "x", "+"))
    try:
        return _BASE_BUILTINS["open"](file, *args, **kwargs)
    except FileNotFoundError:
        if (
            root is not None
            and rel_text is not None
            and not is_write
            and (_os.environ.get("RENPY_PLATFORM") or "").startswith("android")
        ):
            resolved = _resolve_case_insensitive_in_root(root, rel_text)
            if resolved is not None and resolved != file:
                return _BASE_BUILTINS["open"](resolved, *args, **kwargs)
        raise
    except OSError as exc:
        err_no = getattr(exc, "errno", None)
        if is_write and err_no in (1, 13, 30):
            log_root = globals().get("_SESSION_LOG_ROOT")
            if isinstance(log_root, str) and _os.path.isabs(log_root):
                target_rel = rel_text
                if target_rel is None and isinstance(file, str) and root is not None:
                    norm_root = root.rstrip("/") + "/"
                    if file.startswith(norm_root):
                        target_rel = file[len(norm_root):]
                if target_rel:
                    safe_parts = [p for p in target_rel.replace("\\", "/").split("/") if p and p not in (".", "..")]
                    if safe_parts:
                        fallback = _os.path.join(log_root, "game-writes", *safe_parts)
                        try:
                            _os.makedirs(_os.path.dirname(fallback), exist_ok=True)
                            return _BASE_BUILTINS["open"](fallback, *args, **kwargs)
                        except Exception:
                            pass
        if remapped_from_root:
            raise
        raise


def _install_android_compat():
    global _SESSION_ANDROID_COMPAT
    source = globals().get("_ZS_ANDROID_COMPAT_SOURCE")
    if not source:
        return
    platform_mod = _importlib.import_module("_zs_renpy_platform")
    context = platform_mod.session_context()
    if _SESSION_ANDROID_COMPAT is not None:
        _SESSION_ANDROID_COMPAT.resume(platform_mod, context)
        return
    compat_ns = {"__name__": "_zs_android_compat"}
    exec(compile(source, "<ZS Android compat>", "exec"), compat_ns, compat_ns)
    _SESSION_ANDROID_COMPAT = compat_ns["install"](platform_mod, context)


def _suspend_android_compat():
    if _SESSION_ANDROID_COMPAT is not None:
        try:
            _SESSION_ANDROID_COMPAT.suspend()
        except Exception:
            pass


_PRIVATE_MP3_FORBIDDEN_TOP_LEVELS = frozenset((
    "renpy", "pygame", "pygame_sdl2", "android", "jnius", "pyobjus",
    "storekit", "StoreKit", "coremotion", "CoreMotion", "iossupport",
    "lib-dynload", "sitecustomize", "usercustomize", "_virtualenv",
    "pip", "ensurepip", "__pycache__",
))
_PRIVATE_MP3_NATIVE_EXTENSIONS = (
    ".so", ".dylib", ".bundle", ".pyd", ".dll", ".exe", ".a", ".o",
)
_PRIVATE_MP3_MAX_MEMBER_BYTES = 32 << 20
_PRIVATE_MP3_MAX_TOTAL_BYTES = 256 << 20
_PRIVATE_MP3_MAX_FILES = 20000


def _private_mp3_stdlib_names(stdlib_root, paths=None):
    names = set(_sys.builtin_module_names)
    stdlib_set = getattr(_sys, "stdlib_module_names", None)
    if stdlib_set:
        names.update(stdlib_set)
    candidate_roots = []
    if isinstance(stdlib_root, str) and _os.path.isdir(stdlib_root):
        candidate_roots.append(stdlib_root)
    if paths:
        for entry in paths:
            if (
                isinstance(entry, str)
                and entry not in candidate_roots
                and _os.path.isfile(_os.path.join(entry, "tarfile.py"))
            ):
                candidate_roots.append(entry)
    for root in candidate_roots:
        try:
            for entry in _os.listdir(root):
                stem = entry
                for suffix in (".py", ".pyc", ".pyo"):
                    if stem.endswith(suffix):
                        stem = stem[:-len(suffix)]
                        break
                if stem:
                    names.add(stem)
        except OSError:
            pass
    return names


def _stage_private_mp3_python_packages(game_root, stdlib_root, cache_root, paths=None):
    pass








    if (
        not isinstance(game_root, str)
        or not _os.path.isabs(game_root)
        or not isinstance(cache_root, str)
        or not _os.path.isabs(cache_root)
    ):
        return ()

    archive = None
    for candidate in (
        _os.path.join(game_root, "private.mp3"),
        _os.path.join(game_root, "assets", "private.mp3"),
    ):
        if _os.path.isfile(candidate):
            archive = candidate
            break
    if archive is None:
        return ()

    try:
        stat_info = _os.stat(archive)
    except OSError:
        return ()

    major = _sys.version_info[0]
    minor = _sys.version_info[1]
    base_dir = _os.path.join(cache_root, "private-packages")
    stage_name = f"v1-py{major}.{minor}-{stat_info.st_size}-{int(stat_info.st_mtime)}"
    stage_dir = _os.path.join(base_dir, stage_name)
    ready_marker = _os.path.join(stage_dir, ".ready")
    site_dir = _os.path.join(stage_dir, "site-packages")
    lib_dir = _os.path.join(stage_dir, "lib")

    def collect_nonempty_dirs(site_path, lib_path):
        found = []
        for path in (site_path, lib_path):
            try:
                if _os.path.isdir(path) and _os.listdir(path):
                    found.append(path)
            except OSError:
                pass
        return tuple(found)

    if _os.path.isfile(ready_marker):
        return collect_nonempty_dirs(site_dir, lib_dir)

    import importlib.util as _importlib_util
    import shutil as _shutil
    import tarfile as _tarfile

    expected_magic = _importlib_util.MAGIC_NUMBER
    stdlib_names = _private_mp3_stdlib_names(stdlib_root, paths)
    lib_prefix_re = _re.compile(rf"^lib/python(?:lib)?{major}\.\d+/")
    tmp_dir = f"{stage_dir}.tmp.{_os.getpid()}"

    try:
        _os.makedirs(base_dir, exist_ok=True)
        if _os.path.exists(tmp_dir):
            _shutil.rmtree(tmp_dir, ignore_errors=True)
        tmp_site = _os.path.join(tmp_dir, "site-packages")
        tmp_lib = _os.path.join(tmp_dir, "lib")
        _os.makedirs(tmp_dir, exist_ok=True)

        total_bytes = 0
        extracted_files = 0
        raw_open = _BASE_BUILTINS["open"]

        with _tarfile.open(archive, "r:gz") as bundle:
            for member in bundle:
                if (
                    not member.isfile()
                    or member.size < 0
                    or member.size > _PRIVATE_MP3_MAX_MEMBER_BYTES
                ):
                    continue
                name = member.name.replace("\\", "/")
                while name.startswith("./"):
                    name = name[2:]
                match = lib_prefix_re.match(name)
                if match is None:
                    continue
                rel = name[match.end():]
                if not rel or rel == "site-packages":
                    continue
                if rel.startswith("site-packages/"):
                    target_root = tmp_site
                    rel = rel[len("site-packages/"):]
                else:
                    target_root = tmp_lib
                parts = rel.split("/")
                if not parts or any(part in ("", ".", "..") for part in parts):
                    continue
                top = parts[0]
                if top.endswith(".pth"):
                    continue
                top_stem = top
                for suffix in (".py", ".pyc", ".pyo"):
                    if top_stem.endswith(suffix):
                        top_stem = top_stem[:-len(suffix)]
                        break
                if (
                    not top_stem
                    or top_stem in _PRIVATE_MP3_FORBIDDEN_TOP_LEVELS
                    or top_stem in stdlib_names
                ):
                    continue
                lower_rel = rel.lower()
                if lower_rel.endswith(_PRIVATE_MP3_NATIVE_EXTENSIONS):
                    continue
                if (
                    lower_rel.endswith((".pyc", ".pyo"))
                    and ".cpython-" in parts[-1]
                    and "__pycache__" not in parts[:-1]
                ):
                    continue
                stream = bundle.extractfile(member)
                if stream is None:
                    continue
                data = stream.read()
                if lower_rel.endswith((".pyc", ".pyo")):
                    if len(data) < 16 or data[:4] != expected_magic:
                        continue
                if (
                    total_bytes + len(data) > _PRIVATE_MP3_MAX_TOTAL_BYTES
                    or extracted_files >= _PRIVATE_MP3_MAX_FILES
                ):
                    break
                out_path = _os.path.join(target_root, *parts)
                parent_dir = _os.path.dirname(out_path)
                try:
                    _os.makedirs(parent_dir, exist_ok=True)
                    if _os.path.isdir(out_path):
                        continue
                    with raw_open(out_path, "wb") as output:
                        output.write(data)
                except OSError:
                    continue
                total_bytes += len(data)
                extracted_files += 1

        with raw_open(_os.path.join(tmp_dir, ".ready"), "wb") as stamp:
            stamp.write(b"ok\n")
        try:
            _os.rename(tmp_dir, stage_dir)
        except OSError:
            if _os.path.isfile(ready_marker):
                _shutil.rmtree(tmp_dir, ignore_errors=True)
            else:
                if _os.path.exists(stage_dir):
                    _shutil.rmtree(stage_dir, ignore_errors=True)
                _os.rename(tmp_dir, stage_dir)
        return collect_nonempty_dirs(site_dir, lib_dir)
    except Exception:
        try:
            _shutil.rmtree(tmp_dir, ignore_errors=True)
        except Exception:
            pass
        return ()


def _install_game_relative_open(argv):
    global _SESSION_GAME_ROOT
    
    root = argv[1] if len(argv) > 1 else None
    if not isinstance(root, str) or not _os.path.isabs(root):
        raise RuntimeError("host game root is unavailable")
    _SESSION_GAME_ROOT = root
    _builtins.open = _game_relative_open


def prepare(paths, argv, cache_root, log_root, device_idiom, preferred_locale):
    global _SESSION_LOG_ROOT
    _SESSION_LOG_ROOT = log_root
    _sys.path[:] = paths
    game_root = argv[1] if len(argv) > 1 else None
    os_file = getattr(_os, "__file__", None)
    stdlib_root = _os.path.dirname(os_file) if isinstance(os_file, str) else None
    private_paths = _stage_private_mp3_python_packages(
        game_root,
        stdlib_root,
        cache_root,
        paths,
    )
    for extra_path in private_paths:
        if extra_path not in _sys.path:
            _sys.path.append(extra_path)
    _install_site_builtins()
    _install_game_relative_open(argv)
    _install_session_thread_guards()
    _sys.argv[:] = argv
    _sys.pycache_prefix = _os.path.join(cache_root, "python")
    
    
    
    _sys.dont_write_bytecode = False
    temporary_root = _os.environ.get("TMPDIR")
    if not temporary_root or not _os.path.isabs(temporary_root):
        raise RuntimeError("host temporary root is unavailable")
    _tempfile.tempdir = temporary_root
    _install_restricted_process_surface()
    if _REAL_STATE == _REAL_READY:
        _install_android_compat()
        restricted_errors = []
        _reassert_restricted_modules(restricted_errors)
        if restricted_errors:
            raise RuntimeError(restricted_errors[0])
    else:
        _install_restricted_pyobjus(device_idiom, preferred_locale)
        _install_restricted_subprocess()
        _install_restricted_fcntl()
        _install_restricted_ctypes()
        _install_denied_module_stubs()
        _install_android_compat()
        _capture_restricted_modules()
    _importlib.invalidate_caches()
    _sys.modules.pop(__name__, None)


def cleanup(real_lifecycle=False):
    global _SESSION_GAME_ROOT
    errors = []
    _SESSION_GAME_ROOT = None
    _suspend_android_compat()
    globals().get("_zs_progress_close", lambda: None)()
    globals().get("_zs_translation_close", lambda: None)()
    globals().get("_zs_variables_close", lambda: None)()
    globals().get("_zs_mouse_mode_close", lambda: None)()
    globals().get("_zs_movie_frame_size_close", lambda: None)()
    globals().get("_zs_movie_clock_close", lambda: None)()
    globals().get("_zs_gl1_texture_release_close", lambda: None)()
    globals().get("_zs_image_cache_budget_close", lambda: None)()
    globals().get("_zs_legacy_game_close", lambda: None)()
    globals().get("_zs_text_input_close", lambda: None)()
    globals().get("_zs_game_audio_mute_close", lambda: None)()
    globals().get("_zs_unload_optional_integrations", lambda: None)()
    _sys.settrace(None)
    _sys.setprofile(None)
    _reassert_restricted_modules(errors)
    if real_lifecycle:
        _reset_real_session(errors)
    elif _REAL_STATE == _REAL_COLD:
        
        
        _best_effort_shutdown(errors, require_native_media_cleanup=False)

    _wake_session_threads_for_teardown()
    _await_transient_threads(errors)
    _restore_session_thread_guards()

    try:
        _remove_transient_modules()
    except Exception as exc:
        errors.append(f"{type(exc).__name__} during module removal: {exc}")

    _sys.path[:] = _BASE_PATH
    _sys.argv[:] = _BASE_ARGV
    _sys.meta_path[:] = (
        _REAL_ENGINE_META_PATH
        if real_lifecycle and _REAL_ENGINE_META_PATH
        else _BASE_META_PATH
    )
    _sys.path_hooks[:] = _BASE_PATH_HOOKS
    _sys.path_importer_cache.clear()
    _sys.excepthook = _BASE_EXCEPThOOK
    _sys.displayhook = _BASE_DISPLAYHOOK
    _sys.stdin = _BASE_STDIN
    _sys.stdout = _BASE_STDOUT
    _sys.stderr = _BASE_STDERR
    _sys.settrace(_BASE_TRACE)
    _sys.setprofile(_BASE_PROFILE)
    _sys.pycache_prefix = _BASE_PYCACHE_PREFIX
    _sys.dont_write_bytecode = _BASE_DONT_WRITE_BYTECODE
    _tempfile.tempdir = _BASE_TEMPDIR
    _warnings.filters[:] = _BASE_WARNINGS

    builtins_baseline = (
        _REAL_ENGINE_BUILTINS
        if real_lifecycle and _REAL_ENGINE_BUILTINS
        else _BASE_BUILTINS
    )
    current_builtins = vars(_builtins)
    for name in tuple(current_builtins):
        if name not in builtins_baseline:
            current_builtins.pop(name, None)
    current_builtins.update(builtins_baseline)

    clear_atexit = getattr(_atexit, "_clear", None)
    if clear_atexit is not None:
        clear_atexit()
    _importlib.invalidate_caches()
    _unfreeze_session_gc()
    _gc.collect()
    _gc.collect()
    if real_lifecycle and _REAL_STATE == _REAL_READY:
        try:
            _validate_engine_baseline()
            _validate_pygame_baseline()
        except Exception as exc:
            errors.append(f"{type(exc).__name__} after Ren'Py cleanup: {exc}")
    _sys.modules[__name__] = _CONTROL_MODULE
    return tuple(errors)
