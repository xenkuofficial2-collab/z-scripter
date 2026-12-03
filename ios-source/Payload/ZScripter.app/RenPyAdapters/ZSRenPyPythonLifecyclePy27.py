pass





import atexit as _atexit
import __builtin__ as _builtin
import codecs as _codecs
import cPickle as _cPickle
import encodings as _encodings
import encodings.utf_8 as _encodings_utf_8
import errno as _errno
import gc as _gc
import imp as _imp
import locale as _locale
import os as _os
import re as _re
import sys as _sys
import tempfile as _tempfile
import threading as _threading
import time as _time
import types as _types
import warnings as _warnings


def _embedded_preferred_encoding(do_setlocale=True):
    pass
    del do_setlocale
    return "utf-8"


_set_default_encoding = getattr(_sys, "setdefaultencoding", None)
if callable(_set_default_encoding):
    _set_default_encoding("utf-8")
if _sys.getdefaultencoding().lower().replace("_", "-") != "utf-8":
    raise RuntimeError("Python 2 process default encoding is not UTF-8")
_locale.getpreferredencoding = _embedded_preferred_encoding


class _SelectedNativeSubmoduleImporter(object):
    pass










    def find_module(self, fullname, path=None):
        if (
                ("." in fullname or
                 fullname in _SELECTED_ROOT_NATIVE_MODULES) and
                _selected_native_module_available(fullname)):
            return self
        return None

    def load_module(self, fullname):
        existing = _sys.modules.get(fullname)
        if existing is not None:
            module = existing
        else:
            shortname = fullname.rsplit(".", 1)[-1]
            prior_short_module = _sys.modules.get(shortname)
            prior_for_active_load = _LOADING_NATIVE_SUBMODULES.get(fullname)
            if fullname in _LOADING_NATIVE_SUBMODULES:
                module = _sys.modules.get(shortname)
                if module is None or module is prior_for_active_load:
                    raise ImportError(
                        "selected native module has an unresolved import "
                        "cycle: " + fullname)
                _sys.modules[fullname] = module
                return _bind_static_native_origin(fullname, module)
            _LOADING_NATIVE_SUBMODULES[fullname] = prior_short_module
            try:
                module = _initialize_selected_native_module(fullname)
            finally:
                del _LOADING_NATIVE_SUBMODULES[fullname]
            if module is None:
                raise ImportError(
                    "selected native module unavailable: " + fullname)
        return _bind_static_native_origin(fullname, module)


_NATIVE_EXTENSION_ROOT = None
_LOADING_NATIVE_SUBMODULES = {}
_SELECTED_NATIVE_INITIALIZER = None
_SELECTED_NATIVE_MEMBERSHIP = None
_PROCESS_NATIVE_MEDIA_CLEANUP = None
_SELECTED_ROOT_NATIVE_MODULES = frozenset(("_renpy", "_renpybidi"))
_BUILTIN_SUBMODULE_IMPORTER = _SelectedNativeSubmoduleImporter()
_sys.meta_path.insert(0, _BUILTIN_SUBMODULE_IMPORTER)


class _Python3StdlibNameImporter(object):
    pass










    ALIASES = {"queue": "Queue"}

    def find_module(self, fullname, path=None):
        if path is not None or fullname not in self.ALIASES:
            return None
        try:
            found = _imp.find_module(fullname)
        except ImportError:
            return self
        if found[0] is not None:
            found[0].close()
        return None

    def load_module(self, fullname):
        module = _sys.modules.get(fullname)
        if module is None:
            target = self.ALIASES[fullname]
            __import__(target)
            module = _sys.modules[target]
            _sys.modules[fullname] = module
        return module


_sys.meta_path.append(_Python3StdlibNameImporter())

_CONTROL_MODULE = _sys.modules[__name__]
_BASE_MODULES = dict(_sys.modules)
_BASE_BUILTINS = dict(vars(_builtin))
_BASE_PATH = tuple(_sys.path)
_BASE_ARGV = tuple(_sys.argv)
_BASE_META_PATH = tuple(_sys.meta_path)
_DORMANT_META_PATH = tuple(
    finder for finder in _BASE_META_PATH
    if finder is not _BUILTIN_SUBMODULE_IMPORTER
)
_BASE_PATH_HOOKS = tuple(_sys.path_hooks)
_BASE_EXCEPThOOK = _sys.excepthook
_BASE_DISPLAYHOOK = _sys.displayhook
_BASE_STDIN = _sys.stdin
_BASE_STDOUT = _sys.stdout
_BASE_STDERR = _sys.stderr
_BASE_WARNINGS = list(_warnings.filters)
_BASE_TEMPDIR = _tempfile.tempdir
_BASE_DONT_WRITE_BYTECODE = _sys.dont_write_bytecode
_BASE_UTF8_ENCODE = _codecs.utf_8_encode
_BASE_UTF8_DECODE = _codecs.utf_8_decode
_BASE_IMPORT = _builtin.__import__
_BASE_THREAD_IDS = frozenset(
    thread.ident for thread in _threading.enumerate()
    if thread.ident is not None
)
_BASE_PROCESS_CODE_BINDINGS = []
_PROCESS_NATIVE_CODE_BINDINGS = {}
_PROCESS_STDLIB_ROOT = None
_PROCESS_STDLIB_MODULE_RETAINERS = {}
_PROCESS_STDLIB_MODULE_BINDINGS = {}
_PROCESS_STDLIB_ORIGIN_CACHE = {}
_PROCESS_STDLIB_IMPORT_STATE = _threading.local()
_PROCESS_STDLIB_IMPORT_MISSING = object()
_PROCESS_DICT_TYPE = dict
_PROCESS_DICT_METHODS = tuple(
    (name, getattr(_PROCESS_DICT_TYPE, name))
    for name in ("items", "keys", "values")
)
_base_seen_module_ids = set()
for _base_module in _BASE_MODULES.values():
    if _base_module is None or id(_base_module) in _base_seen_module_ids:
        continue
    _base_seen_module_ids.add(id(_base_module))
    try:
        _base_namespace = vars(_base_module)
    except TypeError:
        continue
    for _base_name, _base_value in _base_namespace.items():
        if callable(_base_value):
            _BASE_PROCESS_CODE_BINDINGS.append(
                (_base_module, _base_name, _base_value))
del _base_seen_module_ids
try:
    del _base_module
    del _base_namespace
    del _base_name
    del _base_value
except NameError:
    pass

_SESSION_ENVIRONMENT = None
_SESSION_EXACT_RELEASE = None
_SESSION_NATIVE_MODULE_SET_ID = None
_SESSION_DEVICE_IDIOM = 0
_SESSION_LOCALE = "en"
_SESSION_PROJECT_ROOT = None
_SESSION_WRITABLE_ROOT = None
_SESSION_BASE_WORKING_DIRECTORY = None
_SESSION_FIRST_INTERACTION = False
_SESSION_FIRST_FRAME = False
_SESSION_STARTUP_STAGE = 0
_SESSION_STARTUP_STAGE_COMPLETE = False
_SESSION_STARTUP_UNITS = (0, 0)
_SESSION_STARTUP_PROBE = None
_SESSION_SCRIPT_LOAD_REASONS = None
_SESSION_ARCHIVED_SCRIPT_SHADOWING = None
_SESSION_RUNTIME_COMPAT_BINDINGS = []
_SESSION_RUNTIME_COMPAT_CALLBACKS = []
_SESSION_RUNTIME_COMPAT_MODULES = []
_SESSION_THREAD_GUARD_BINDINGS = []
_SESSION_TEARDOWN_ACTIVE = False
_SESSION_SOCKET_GUARD = None
_SESSION_SOCKET_TIMEOUT_SECONDS = 5.0
_SESSION_IOS_STEAM_BINDING = None
_SESSION_PARSE_ERROR_REPORTS = None
_SESSION_FAULT_SNAPSHOT_REPORTS = None
_SESSION_LOG_ROOT = None
_zs_recent_interactions = []
_ZS_RECENT_INTERACTIONS_LIMIT = 32
_ZS_INTERACTION_STEP_COUNT = 0
_SESSION_FOREIGN_SAVE_REASONS = None
_SESSION_ARCHIVE_INDEX_REASONS = None
_SESSION_UNKNOWN_CONFIG_REASONS = None
_SESSION_STARTUP_INITCODE = None
_SESSION_RENDERER_INFO_BINDINGS = ()
_SESSION_OWNER_THREAD_ID = None
_SESSION_DISPLAY_THREAD_OWNER = None
_SESSION_DISPLAY_THREAD_ORIGINALS = None
_SESSION_DISPLAY_THREAD_WRAPPERS = None
_ENGINE_FONT_LOADER_OWNER = None
_ENGINE_FONT_LOADER_ORIGINAL = None
_ENGINE_FONT_LOADER_WRAPPER = None
_ENGINE_SCRIPT_READER_OWNER = None
_ENGINE_SCRIPT_READER_ORIGINAL = None
_ENGINE_SCRIPT_READER_WRAPPER = None
_ENGINE_RPA2_READER_OWNER = None
_ENGINE_RPA2_READER_ORIGINAL = None
_ENGINE_RPA2_READER_WRAPPER = None
_ENGINE_ALT_RPA_OWNER = None
_ENGINE_ALT_RPA_WRAPPER = None
_ENGINE_LIVE_COMPOSITE_OWNER = None
_ENGINE_LIVE_COMPOSITE_ORIGINAL = None
_ENGINE_LIVE_COMPOSITE_WRAPPER = None
_ENGINE_ATL_NAMED_TRANSFORM_OWNER = None
_ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_INIT = None
_ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_CALL = None
_ENGINE_ATL_NAMED_TRANSFORM_INIT_WRAPPER = None
_ENGINE_ATL_NAMED_TRANSFORM_CALL_WRAPPER = None
_ENGINE_MEDIA_CHANNEL_OWNER = None
_ENGINE_MEDIA_CHANNEL_ORIGINAL = None
_ENGINE_MEDIA_CHANNEL_WRAPPER = None
_SESSION_SCREENSHOT_OWNER = None
_SESSION_SCREENSHOT_ORIGINAL = None
_SESSION_SCREENSHOT_WRAPPER = None
_SESSION_QUIT_EVENT_OWNER = None
_SESSION_QUIT_EVENT_ORIGINAL = None
_SESSION_QUIT_EVENT_WRAPPER = None
_SESSION_ICLOUD_PERSISTENT_BINDING = None
_SESSION_AUDIO_LIFECYCLE_OWNER = None
_SESSION_AUDIO_LIFECYCLE_ORIGINALS = None
_SESSION_AUDIO_LIFECYCLE_WRAPPERS = None
_SESSION_AUDIO_RESERVE_BINDING = None
_AUDIO_CHANNEL_RESERVE = 256
_SESSION_SCRIPT_FILE_OWNER = None
_SESSION_SCRIPT_FILE_ORIGINAL = None
_SESSION_SCRIPT_FILE_WRAPPER = None
_SESSION_SCRIPT_FILE_HAD_BINDING = False
_SESSION_PERIODIC_CALLBACK_BINDING = None


def _bind_static_native_origin(fullname, module):
    pass
    shortname = fullname.rsplit(".", 1)[-1]
    if "." in fullname:
        
        
        
        
        builtin_callable_types = (
            _types.BuiltinFunctionType,
            _types.BuiltinMethodType,
        )
        for value in tuple(vars(module).values()):
            if (
                    isinstance(value, builtin_callable_types) and
                    getattr(value, "__module__", None) == shortname):
                value.__module__ = fullname
        if getattr(module, "__name__", None) == shortname:
            module.__name__ = fullname
    if _NATIVE_EXTENSION_ROOT is None or hasattr(module, "__file__"):
        return module
    relative = fullname.split(".")
    relative[-1] += ".so"
    module.__file__ = _os.path.join(
        _NATIVE_EXTENSION_ROOT,
        "lib",
        "python2.7",
        *relative)
    return module


def _initialize_selected_native_module(fullname):
    pass
    global _SELECTED_NATIVE_INITIALIZER
    if _SELECTED_NATIVE_INITIALIZER is None:
        import _zs_renpy_native_control as native_control
        initializer = getattr(
            native_control,
            "_initialize_selected_native_module",
            None)
        if not callable(initializer):
            raise RuntimeError(
                "selected native-module initializer is unavailable")
        _SELECTED_NATIVE_INITIALIZER = initializer
        delattr(native_control, "_initialize_selected_native_module")
        if hasattr(native_control, "_initialize_selected_native_module"):
            raise RuntimeError(
                "selected native-module initializer remained exposed")
    return _SELECTED_NATIVE_INITIALIZER(fullname)


def _selected_native_module_available(fullname):
    pass
    global _SELECTED_NATIVE_MEMBERSHIP
    if _SELECTED_NATIVE_MEMBERSHIP is None:
        import _zs_renpy_native_control as native_control
        membership = getattr(
            native_control,
            "_selected_native_module_available",
            None)
        if not callable(membership):
            raise RuntimeError(
                "selected native-module membership is unavailable")
        _SELECTED_NATIVE_MEMBERSHIP = membership
        delattr(native_control, "_selected_native_module_available")
        if hasattr(native_control, "_selected_native_module_available"):
            raise RuntimeError(
                "selected native-module membership remained exposed")
    return bool(_SELECTED_NATIVE_MEMBERSHIP(fullname))


_SESSION_DRAW_SCREEN_OWNER = None
_SESSION_DRAW_SCREEN_ORIGINAL = None
_SESSION_DRAW_SCREEN_WRAPPER = None
_SESSION_FRAME_WAIT_BINDINGS = {}
_SESSION_FRAME_FLIP_BINDING = None
_FRAME_VIEWPORT_NATIVE_OWNER = None
_FRAME_VIEWPORT_PUBLISHER = None
_PROCESS_STARTUP_PUBLISHER = None
_PROCESS_RUNTIME_EXCEPTION_PUBLISHER = None
_PUBLISHED_RUNTIME_EXCEPTION = object()
_SESSION_PENDING_RUNTIME_EXCEPTION = None
_ENGINE_CANONICAL_MODULES = {}
_ENGINE_PARENT_MODULES = {}
_ENGINE_PARENT_BINDINGS = {}
_ENGINE_IMPORT_ALL = None
_ENGINE_SESSION_IMPORT_ALL = None
_ENGINE_RELOAD_ALL = None
_SESSION_UTTER_RESTART_BINDINGS = ()
_ENGINE_BUILTINS = None
_ENGINE_DICTVIEW_METHODS = None
_ENGINE_ACTIVE = False
_ENGINE_SUSPENDED = False
_ENGINE_BACKUP = None
_ENGINE_FREE_MEMORY = None
_ENGINE_SESSION = None
_ENGINE_SESSION_VALUES = {}
_ENGINE_PYGAME_BASELINE = None
_ENGINE_PYGAME_DORMANT = False
_ENGINE_MULTIPERSISTENT_ORIGINAL = None
_ENGINE_MULTIPERSISTENT_LOCK = _threading.RLock()
_ENGINE_RESET_BACKUP = "backup-restore"
_ENGINE_RESET_DESTRUCTIVE_IMPORT = "destructive-import"
_ENGINE_RESET_GRAPH_RETIREMENT = "graph-retirement"


def _restore_process_code_bindings():
    pass







    for module, name, expected in _BASE_PROCESS_CODE_BINDINGS:
        namespace = vars(module)
        if namespace.get(name) is not expected:
            namespace[name] = expected
    for module, name, expected, _module_name in (
            _PROCESS_NATIVE_CODE_BINDINGS.values()):
        namespace = vars(module)
        if namespace.get(name) is not expected:
            namespace[name] = expected
    for module, name, expected, _module_name in (
            _PROCESS_STDLIB_MODULE_BINDINGS.values()):
        namespace = vars(module)
        if namespace.get(name) is not expected:
            namespace[name] = expected


def _capture_exact_engine_builtin_types():
    pass
    global _ENGINE_DICTVIEW_METHODS

    dictviews = _sys.modules.get("renpy.compat.dictviews")
    if dictviews is None:
        for name, expected in _PROCESS_DICT_METHODS:
            if vars(_PROCESS_DICT_TYPE).get(name) is not expected:
                raise RuntimeError(
                    "Python 2 built-in dict changed without its Ren'Py owner")
        _ENGINE_DICTVIEW_METHODS = ()
        return
    if not callable(getattr(dictviews, "add_attribute", None)):
        raise RuntimeError(
            "Python 2 Ren'Py dict compatibility mutator is unavailable")

    captured = []
    for name, expected in _PROCESS_DICT_METHODS:
        active = vars(_PROCESS_DICT_TYPE).get(name)
        fallback = vars(_PROCESS_DICT_TYPE).get("_" + name)
        if active is None or fallback is not expected:
            raise RuntimeError(
                "Python 2 Ren'Py dict compatibility baseline is recursive: " +
                name)
        captured.append((name, active))
    _ENGINE_DICTVIEW_METHODS = tuple(captured)


def _restore_exact_engine_builtin_types():
    pass








    if _ENGINE_DICTVIEW_METHODS is None:
        _capture_exact_engine_builtin_types()

    dictviews = _sys.modules.get("renpy.compat.dictviews")
    if dictviews is None:
        if _ENGINE_DICTVIEW_METHODS:
            raise RuntimeError(
                "Python 2 Ren'Py dict compatibility owner disappeared")
        for name, expected in _PROCESS_DICT_METHODS:
            if vars(_PROCESS_DICT_TYPE).get(name) is not expected:
                raise RuntimeError(
                    "Python 2 built-in dict changed without its Ren'Py owner")
        return
    add_attribute = getattr(dictviews, "add_attribute", None)
    if not callable(add_attribute):
        raise RuntimeError(
            "Python 2 Ren'Py dict compatibility restorer is unavailable")
    captured = dict(_ENGINE_DICTVIEW_METHODS)
    for name, _expected in _PROCESS_DICT_METHODS:
        if captured.get(name) is not vars(_PROCESS_DICT_TYPE).get(name):
            raise RuntimeError(
                "Python 2 Ren'Py dict compatibility hook changed before "
                "dormancy: " + name)
    for name, expected in _PROCESS_DICT_METHODS:
        add_attribute(_PROCESS_DICT_TYPE, "_" + name, expected)
        add_attribute(_PROCESS_DICT_TYPE, name, expected)
    for name, expected in _PROCESS_DICT_METHODS:
        if (
                vars(_PROCESS_DICT_TYPE).get(name) is not expected or
                vars(_PROCESS_DICT_TYPE).get("_" + name) is not expected):
            raise RuntimeError(
                "Python 2 Ren'Py dict compatibility hook survived retirement")


def _resume_exact_engine_builtin_types():
    pass
    if _ENGINE_DICTVIEW_METHODS is None:
        raise RuntimeError(
            "Python 2 Ren'Py dict compatibility baseline is unavailable")
    if not _ENGINE_DICTVIEW_METHODS:
        for name, expected in _PROCESS_DICT_METHODS:
            if vars(_PROCESS_DICT_TYPE).get(name) is not expected:
                raise RuntimeError(
                    "Python 2 built-in dict changed before engine resume")
        return

    dictviews = _sys.modules.get("renpy.compat.dictviews")
    add_attribute = (
        None if dictviews is None
        else getattr(dictviews, "add_attribute", None)
    )
    if not callable(add_attribute):
        raise RuntimeError(
            "Python 2 Ren'Py dict compatibility resumer is unavailable")
    captured = dict(_ENGINE_DICTVIEW_METHODS)
    for name, expected in _PROCESS_DICT_METHODS:
        if (
                name not in captured or
                vars(_PROCESS_DICT_TYPE).get(name) is not expected or
                vars(_PROCESS_DICT_TYPE).get("_" + name) is not
                    expected):
            raise RuntimeError(
                "Python 2 built-in dict was not dormant before engine resume")
    for name, expected in _PROCESS_DICT_METHODS:
        add_attribute(_PROCESS_DICT_TYPE, "_" + name, expected)
        add_attribute(_PROCESS_DICT_TYPE, name, captured[name])
    for name, expected in _PROCESS_DICT_METHODS:
        if (
                vars(_PROCESS_DICT_TYPE).get(name) is not captured[name] or
                vars(_PROCESS_DICT_TYPE).get("_" + name) is not
                    expected):
            raise RuntimeError(
                "Python 2 Ren'Py dict compatibility hook did not resume")


def _capture_substrate_native_code_bindings(modules):
    pass








    for module_name, module in modules.items():
        if (
                module_name in _BASE_MODULES or
                not _is_process_native_module(module_name, module) or
                _is_exact_engine_native_module(module_name, module)):
            continue
        for name, expected in tuple(vars(module).items()):
            if not callable(expected):
                continue
            key = (id(module), name)
            prior = _PROCESS_NATIVE_CODE_BINDINGS.get(key)
            if prior is not None:
                if prior[0] is not module or prior[2] is not expected:
                    raise RuntimeError(
                        "process-owned Python 2 native callable changed "
                        "before capture: %s.%s" % (module_name, name))
                continue
            _PROCESS_NATIVE_CODE_BINDINGS[key] = (
                module,
                name,
                expected,
                module_name,
            )


def _is_process_stdlib_module(module):
    pass
    if module is None or _PROCESS_STDLIB_ROOT is None:
        return False
    try:
        origin = vars(module).get("__file__")
    except TypeError:
        return False
    if not isinstance(origin, basestring):
        return False
    if _os.path.splitext(origin)[1] not in (".py", ".pyc", ".pyo"):
        return False
    cache_key = (_PROCESS_STDLIB_ROOT, origin)
    cached = _PROCESS_STDLIB_ORIGIN_CACHE.get(cache_key)
    if cached is not None:
        return cached
    resolved = _os.path.realpath(origin)
    result = (
        resolved == _PROCESS_STDLIB_ROOT or
        resolved.startswith(_PROCESS_STDLIB_ROOT + _os.sep)
    )
    _PROCESS_STDLIB_ORIGIN_CACHE[cache_key] = result
    return result


def _capture_process_stdlib_modules(modules):
    pass






    for module_name, module in tuple(modules.items()):
        if (
                module_name in _BASE_MODULES or
                _engine_module_name(module_name)):
            continue
        module_id = id(module)
        if module_id not in _PROCESS_STDLIB_MODULE_RETAINERS:
            if not _is_process_stdlib_module(module):
                continue
            
            
            
            
            
            _PROCESS_STDLIB_MODULE_RETAINERS[module_id] = module
        for name, expected in tuple(vars(module).items()):
            if (
                    not isinstance(expected, _types.ModuleType) or
                    not _is_process_native_module(
                        getattr(expected, "__name__", name),
                        expected) or
                    _is_exact_engine_native_module(
                        getattr(expected, "__name__", name),
                        expected)):
                continue
            key = (id(module), name)
            prior = _PROCESS_STDLIB_MODULE_BINDINGS.get(key)
            if prior is not None:
                if prior[0] is not module or prior[2] is not expected:
                    raise RuntimeError(
                        "process-owned Python 2 stdlib module binding changed "
                        "before capture: %s.%s" % (module_name, name))
                continue
            _PROCESS_STDLIB_MODULE_BINDINGS[key] = (
                module,
                name,
                expected,
                module_name,
            )




_DDLC_MOD_MISSING_BASE_REASON = (
    "This game is a Doki Doki Literature Club! mod, and DDLC's own files are "
    "missing from it. Import Doki Doki Literature Club! and add this mod to it."
)


def _process_owned_import(name, globals=None, locals=None, fromlist=(),
                          level=-1):
    pass













    state = _PROCESS_STDLIB_IMPORT_STATE
    depth = getattr(state, "depth", 0)
    outermost = depth == 0
    if outermost:
        state.module_count = len(_sys.modules)
        state.module_identities = {}

    identities = state.module_identities
    if isinstance(name, basestring) and name not in identities:
        identities[name] = _sys.modules.get(
            name,
            _PROCESS_STDLIB_IMPORT_MISSING,
        )

    state.depth = depth + 1
    try:
        try:
            result = _BASE_IMPORT(name, globals, locals, fromlist, level)
        except ImportError:
            if name == "singleton":
                raise ImportError(_DDLC_MOD_MISSING_BASE_REASON)
            raise
        if outermost:
            module_table_changed = (
                len(_sys.modules) != state.module_count or
                any(
                    _sys.modules.get(
                        module_name,
                        _PROCESS_STDLIB_IMPORT_MISSING,
                    ) is not previous
                    for module_name, previous in
                    state.module_identities.items()
                )
            )
            if module_table_changed:
                _capture_process_stdlib_modules(_sys.modules)
        return result
    finally:
        state.depth = depth
        if outermost:
            del state.module_count
            del state.module_identities


def _install_process_stdlib_ownership(stdlib_root):
    pass
    global _PROCESS_STDLIB_ROOT
    if not isinstance(stdlib_root, basestring) or not _os.path.isabs(
            stdlib_root):
        raise RuntimeError(
            "Python 2 substrate stdlib root must be absolute")
    canonical_root = _os.path.realpath(stdlib_root)
    if not _os.path.isdir(canonical_root):
        raise RuntimeError(
            "Python 2 substrate stdlib root is unavailable")
    if _PROCESS_STDLIB_ROOT is None:
        _PROCESS_STDLIB_ROOT = canonical_root
    elif _PROCESS_STDLIB_ROOT != canonical_root:
        raise RuntimeError(
            "Python 2 substrate stdlib root changed")
    _capture_process_stdlib_modules(_sys.modules)
    _builtin.__import__ = _process_owned_import
_ENGINE_RESET_MODE = None
_ENGINE_BACKUP_CAPTURE_UNAVAILABLE = False
_SESSION_STUB_MODULE_NAMES = frozenset((
    "AppKit", "CoreMotion", "Quartz", "StoreKit", "_ctypes",
    "android", "android.activity",
    "android.apk", "android.runnable", "android.sound", "coremotion", "ctypes", "ctypes.util", "dl", "fcntl",
    "grp", "jnius", "mmap", "pwd", "pyjnius", "pyobjus",
    "pyobjus.dylib_manager", "pyobjus.objc_py_types", "resource", "socket",
    "ssl", "storekit", "subprocess", "termios", "_scproxy",
))
_SESSION_ANDROID_COMPAT = None

_NATIVE_CONTROL_STOP = 1
_NATIVE_CONTROL_AUTO = 2
_NATIVE_CONTROL_SKIP = 4
_NATIVE_CONTROL_BACKLOG = 8
_NATIVE_CONTROL_ROLLBACK_COUNT_MASK = 15 << 4
_NATIVE_CONTROL_ENABLE_SKIP_UNREAD = 1 << 8
_NATIVE_CONTROL_DISABLE_SKIP_UNREAD = 1 << 9
_CONFIGURATION_SKIP_UNSEEN_TEXT = 8
_CONFIGURATION_SAFE_MODE = 64
_SESSION_CONFIGURATION_FLAGS = 0
_SESSION_SKIP_EVENT_BINDING = None
_NATIVE_CONTROL_MASK = (
    _NATIVE_CONTROL_STOP | _NATIVE_CONTROL_AUTO | _NATIVE_CONTROL_SKIP |
    _NATIVE_CONTROL_BACKLOG | _NATIVE_CONTROL_ROLLBACK_COUNT_MASK |
    _NATIVE_CONTROL_ENABLE_SKIP_UNREAD | _NATIVE_CONTROL_DISABLE_SKIP_UNREAD)


_STARTUP_STAGE_FRAMEWORK = 4
_STARTUP_STAGE_GAME_RESOURCES = 5
_STARTUP_STAGE_SCRIPT = 6
_STARTUP_STAGE_PERSISTENT_DATA = 7
_STARTUP_STAGE_GAME_INITIALIZATION = 8
_STARTUP_STAGE_ANALYSIS = 9
_STARTUP_STAGE_FIRST_INTERACTION = 12
_STARTUP_STAGE_FIRST_FRAME = 13
_STARTUP_COLD = 1
_STARTUP_STAGE_STARTED = 4
_STARTUP_STAGE_COMPLETED = 8
_STARTUP_FIRST_FRAME = 16


def _deny(description):
    raise OSError(_errno.EPERM, description)


def _install_py27_sandbox_policy(read_roots, write_roots, network_allowed):
    pass






    del read_roots, write_roots, network_allowed


def _restore_py27_sandbox_policy():
    pass


class CalledProcessError(Exception):
    pass

    __module__ = "subprocess"

    def __init__(self, returncode, cmd, output=None):
        self.returncode = returncode
        self.cmd = cmd
        self.output = output

    def __str__(self):
        return "Command '%s' returned non-zero exit status %d" % (
            self.cmd, self.returncode)


class _DeniedPopen(object):
    returncode = None

    def __init__(self, *args, **kwargs):
        del args, kwargs
        
        
        
        
        try:
            renpy = _sys.modules.get("renpy")
            bootstrap = _sys.modules.get("renpy.bootstrap")
            fn = getattr(bootstrap, "bootstrap", None)
            code = getattr(fn, "func_code", None) or getattr(fn, "__code__", None)
            quit_exc = getattr(getattr(renpy, "game", None), "QuitException", None)
            pending = _sys.exc_info()[1]
            frame = _sys._getframe(1)
            if (code is not None and quit_exc is not None and
                    frame is not None and frame.f_code is code and
                    frame.f_globals is vars(bootstrap) and
                    isinstance(pending, quit_exc) and
                    getattr(pending, "relaunch", False) and
                    _ENGINE_ACTIVE and
                    _threading.current_thread().ident == _SESSION_OWNER_THREAD_ID):
                if _ENGINE_RESET_MODE == _ENGINE_RESET_BACKUP:
                    _validate_engine_baseline()
                    raise _HostUtterRestart({}, bool(_SESSION_FIRST_FRAME))
                raise SystemExit(0)
        except (_HostUtterRestart, SystemExit):
            raise
        except Exception:
            pass
        _deny("subprocess execution is disabled")

    def __del__(self):
        pass


class _EmptyProcessProbe(object):
    pass

    def read(self, *args):
        del args
        return ""

    def readline(self, *args):
        del args
        return ""

    def readlines(self, *args):
        del args
        return []

    def __iter__(self):
        return iter(())

    def close(self):
        return None

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        del exc_type, exc_value, traceback
        return False


def _open_empty_process_probe(command, mode="r", buffering=-1):
    del command, buffering
    if mode not in ("r", "rt"):
        _deny("subprocess execution is disabled")
    return _EmptyProcessProbe()


class _UTF8Text(object):
    def __init__(self, value):
        self.value = value

    def UTF8String(self):
        if isinstance(self.value, unicode):
            return self.value.encode("utf-8")
        return str(self.value)


class _Array(object):
    def __init__(self, values=None):
        self.values = list(values or ())

    @classmethod
    def alloc(cls):
        return cls()

    def init(self):
        return self

    def objectAtIndex_(self, index):
        return self.values[index]

    def addObject_(self, value):
        self.values.append(value)

    def lastObject(self):
        if not self.values:
            return None
        return self.values[-1]


class _URL(object):
    def __init__(self, value):
        self._value = value

    @property
    def path(self):
        return _UTF8Text(self._value)


class _NSFileManager(object):
    @classmethod
    def defaultManager(cls):
        return cls()

    def URLsForDirectory_inDomains_(self, directory, domains):
        del directory, domains
        return _Array([_URL(_SESSION_WRITABLE_ROOT)])


class _UIDevice(object):
    @classmethod
    def currentDevice(cls):
        value = cls()
        value.userInterfaceIdiom = _SESSION_DEVICE_IDIOM
        return value


class _NSLocale(object):
    @classmethod
    def preferredLanguages(cls):
        return _Array([_UTF8Text(_SESSION_LOCALE)])


class _DisabledIAPHelper(object):
    finished = True

    @classmethod
    def alloc(cls):
        return cls()

    def init(self):
        return self

    def canMakePayments(self):
        return False

    def hasPurchased_(self, identifier):
        del identifier
        return False

    def hasPurchasedConsumable_(self, identifier):
        del identifier
        return False

    def isDeferred_(self, identifier):
        del identifier
        return False

    def formatPrice_(self, identifier):
        del identifier
        return None

    def __getattr__(self, name):
        del name
        return lambda *args, **kwargs: None


class _AVSpeechUtterance(object):
    @classmethod
    def alloc(cls):
        return cls()

    def initWithString_(self, value):
        self.value = value
        return self


class _AVSpeechSynthesizer(object):
    @classmethod
    def alloc(cls):
        return cls()

    def init(self):
        return self

    def speakUtterance_(self, utterance):
        import _zs_renpy_platform as native
        native.speak(unicode(utterance.value))

    def stopSpeakingAtBoundary_(self, boundary):
        del boundary
        import _zs_renpy_platform as native
        native.stop_speech()


class _Log(object):
    @staticmethod
    def log_(value):
        del value


def _install_restricted_pyobjus():
    module = _types.ModuleType("pyobjus")
    module.__path__ = []
    allowed = {
        "UIDevice": _UIDevice,
        "NSLocale": _NSLocale,
        "NSFileManager": _NSFileManager,
        "IAPHelper": _DisabledIAPHelper,
        "NSMutableArray": _Array,
        "AVSpeechUtterance": _AVSpeechUtterance,
        "AVSpeechSynthesizer": _AVSpeechSynthesizer,
        "Log": _Log,
    }

    def autoclass(name):
        if name not in allowed:
            _deny("Objective-C class %r is not exposed" % (name,))
        return allowed[name]

    module.autoclass = autoclass
    module.objc_str = lambda value: value
    module.objc_arr = lambda value: list(value)

    objc_types = _types.ModuleType("pyobjus.objc_py_types")

    def enum(name, **values):
        del name
        result = _types.ModuleType("_zscripter_enum")
        for key, value in values.items():
            setattr(result, key, value)
        return result

    objc_types.enum = enum
    dylib_manager = _types.ModuleType("pyobjus.dylib_manager")

    def load_framework(name):
        if name != "/System/Library/Frameworks/AVFoundation.framework":
            _deny("framework loading is disabled: %s" % (name,))
        return None

    dylib_manager.load_framework = load_framework
    _sys.modules["pyobjus"] = module
    _sys.modules["pyobjus.objc_py_types"] = objc_types
    _sys.modules["pyobjus.dylib_manager"] = dylib_manager


def _install_inert_ctypes_data(ctypes):
    pass








    class _InertCTypeMeta(type):
        def __mul__(cls, length):
            if not isinstance(length, (int, long)) or length < 0:
                raise TypeError(
                    "ctypes array length must be a non-negative integer")
            return _InertCTypeMeta(
                "%s_Array_%d" % (cls.__name__, length),
                (_InertCArray,), {"_length_": length, "_type_": cls})
        __rmul__ = __mul__

    _InertCBase = _InertCTypeMeta("_InertCBase", (object,), {})

    class _InertCScalar(_InertCBase):
        _default_ = 0

        def __init__(self, value=None):
            self.value = self._default_ if value is None else value

        def __int__(self):
            return int(self.value)

        __index__ = __int__

    class _InertCArray(_InertCBase):
        _length_ = 0
        _type_ = _InertCScalar

        def __init__(self, *values):
            self._values = list(values) + [
                _inert_default(self._type_)
                for _ in range(len(values), self._length_)]

        def __len__(self):
            return self._length_

        def __getitem__(self, index):
            return self._values[index]

        def __setitem__(self, index, value):
            self._values[index] = value

    def _inert_default(field_type):
        if isinstance(field_type, type) and issubclass(field_type, _InertCScalar):
            return field_type._default_
        if isinstance(field_type, _InertCTypeMeta):
            return field_type()
        return None

    class _InertCAggregate(_InertCBase):
        def __init__(self, *args, **kwargs):
            fields = [field[0] for field in self._inert_fields()]
            for name, value in zip(fields, args):
                kwargs.setdefault(name, value)
            for field in self._inert_fields():
                object.__setattr__(self, field[0], _inert_default(field[1]))
            for name, value in kwargs.items():
                setattr(self, name, value)

        @classmethod
        def _inert_fields(cls):
            fields = []
            for owner in reversed(cls.__mro__):
                fields.extend(owner.__dict__.get("_fields_", ()))
            return fields

        def __setattr__(self, name, value):
            for field in self._inert_fields():
                if field[0] == name and len(field) > 2 and \
                        isinstance(value, (int, long)):
                    value &= (1 << field[2]) - 1
            object.__setattr__(self, name, value)

    def scalar(name, default=0):
        return _InertCTypeMeta(name, (_InertCScalar,), {"_default_": default})

    for name in ("c_bool", "c_byte", "c_ubyte", "c_short", "c_ushort",
                 "c_int", "c_uint", "c_long", "c_ulong", "c_longlong",
                 "c_ulonglong", "c_int8", "c_uint8", "c_int16", "c_uint16",
                 "c_int32", "c_uint32", "c_int64", "c_uint64", "c_size_t",
                 "c_ssize_t"):
        setattr(ctypes, name, scalar(name))
    for name in ("c_float", "c_double", "c_longdouble"):
        setattr(ctypes, name, scalar(name, 0.0))
    for name in ("c_char", "c_char_p", "c_wchar", "c_wchar_p", "c_void_p",
                 "py_object"):
        setattr(ctypes, name, scalar(name, None))
    for name in ("Structure", "Union", "BigEndianStructure",
                 "LittleEndianStructure"):
        setattr(ctypes, name, _InertCTypeMeta(name, (_InertCAggregate,), {}))
    ctypes.ARRAY = lambda field_type, length: field_type * length


def _install_policy_stubs():
    
    
    
    _os.system = lambda *args, **kwargs: _deny(
        "process execution is disabled")
    
    
    
    
    _os.popen = _open_empty_process_probe

    subprocess = _types.ModuleType("subprocess")
    subprocess.Popen = _DeniedPopen
    subprocess.CalledProcessError = CalledProcessError
    subprocess.PIPE = -1
    subprocess.STDOUT = -2
    subprocess.call = lambda *args, **kwargs: _deny(
        "subprocess execution is disabled")
    subprocess.check_call = subprocess.call
    subprocess.check_output = subprocess.call
    _sys.modules["subprocess"] = subprocess

    scproxy = _types.ModuleType("_scproxy")
    scproxy._get_proxy_settings = lambda: {
        "exclude_simple": False,
        "exceptions": (),
    }
    scproxy._get_proxies = lambda: {}
    _sys.modules["_scproxy"] = scproxy

    
    
    
    
    
    
    class _DesktopPoint(object):
        x = 0
        y = 0

    class _DesktopEvent(object):
        def CGEvent(self):
            return self

    class _NSEvent(object):
        @staticmethod
        def mouseLocation():
            return _DesktopPoint()

        @staticmethod
        def otherEventWithType_location_modifierFlags_timestamp_windowNumber_context_subtype_data1_data2_(
                *args):
            return _DesktopEvent()

    appkit = _types.ModuleType("AppKit")
    appkit.NSEvent = _NSEvent

    quartz = _types.ModuleType("Quartz")
    for name in (
            "NSSystemDefined", "kCGHIDEventTap", "kCGScrollEventUnitLine",
            "kCGEventLeftMouseDown", "kCGEventLeftMouseUp",
            "kCGEventOtherMouseDown", "kCGEventOtherMouseUp",
            "kCGEventRightMouseDown", "kCGEventRightMouseUp",
            "kCGEventLeftMouseDragged", "kCGEventOtherMouseDragged",
            "kCGEventRightMouseDragged", "kCGEventMouseMoved",
            "kCGMouseButtonLeft", "kCGMouseButtonCenter",
            "kCGMouseButtonRight", "kCGMouseEventClickState"):
        setattr(quartz, name, 0)
    quartz.CGMainDisplayID = lambda: 0
    quartz.CGDisplayPixelsWide = lambda display: 1920
    quartz.CGDisplayPixelsHigh = lambda display: 1080
    quartz.CGEventCreateKeyboardEvent = (
        lambda *args: _DesktopEvent())
    quartz.CGEventCreateScrollWheelEvent = (
        lambda *args: _DesktopEvent())
    quartz.CGEventCreateMouseEvent = (
        lambda *args: _DesktopEvent())
    quartz.CGEventPost = lambda *args: None
    quartz.CGEventSetIntegerValueField = lambda *args: None
    quartz.CGEventSetType = lambda *args: None
    _sys.modules["AppKit"] = appkit
    _sys.modules["Quartz"] = quartz

    fcntl = _types.ModuleType("fcntl")
    fcntl.LOCK_SH = 1
    fcntl.LOCK_EX = 2
    fcntl.LOCK_NB = 4
    fcntl.LOCK_UN = 8
    fcntl.lockf = lambda *args, **kwargs: None
    fcntl.fcntl = lambda *args, **kwargs: _deny(
        "descriptor control is disabled")
    fcntl.flock = fcntl.fcntl
    fcntl.ioctl = fcntl.fcntl
    _sys.modules["fcntl"] = fcntl

    
    
    
    class _InertWindowsFunction(object):
        argtypes = None
        restype = None
        errcheck = None

        def __init__(self, name):
            self.__name__ = name

        def __call__(self, *args, **kwargs):
            del args, kwargs
            return 0

    class _InertWindowsLibrary(object):
        def __init__(self, name):
            self._name = name
            self._functions = {}

        def __getattr__(self, name):
            if name.startswith("_"):
                raise AttributeError(name)
            function = self._functions.get(name)
            if function is None:
                function = _InertWindowsFunction(
                    "%s.%s" % (self._name, name))
                self._functions[name] = function
            return function

    class _InertWindowsDLLLoader(object):
        def __init__(self):
            self._libraries = {}

        def LoadLibrary(self, name, *args, **kwargs):
            del args, kwargs
            key = str(name)
            library = self._libraries.get(key)
            if library is None:
                library = _InertWindowsLibrary(key)
                self._libraries[key] = library
            return library

        def __getattr__(self, name):
            if name.startswith("_"):
                raise AttributeError(name)
            return self.LoadLibrary(name)

        __getitem__ = LoadLibrary

    class _InertProcessLibrary(object):
        _name = None
        _handle = 0

        def __getattr__(self, name):
            raise AttributeError(name)

        def __getitem__(self, name):
            raise AttributeError(name)

    class _RestrictedCDLL(object):
        def __new__(cls, name, *args, **kwargs):
            del args, kwargs
            if name is None or name == "":
                return _InertProcessLibrary()
            raise OSError("dlopen(%r): library is not available on iOS" % (name,))

    class _RestrictedPyDLL(_RestrictedCDLL):
        pass

    class _RestrictedLibraryLoader(object):
        def __init__(self, dlltype):
            self._dlltype = dlltype

        def LoadLibrary(self, name):
            return self._dlltype(name)

        def __getattr__(self, name):
            if name.startswith("_"):
                raise AttributeError(name)
            return self.LoadLibrary(name)

        __getitem__ = LoadLibrary

    def _inert_cast(obj, typ):
        if callable(typ):
            try:
                return typ(obj)
            except Exception:
                try:
                    return typ()
                except Exception:
                    return obj
        return obj

    class _InertUnicodeBuffer(object):
        def __init__(self, text):
            self._text = text

        @property
        def value(self):
            return self._text.split(u"\0", 1)[0]

        @value.setter
        def value(self, new_value):
            self._text = unicode(new_value) if not isinstance(new_value, unicode) else new_value

        @property
        def raw(self):
            return self._text

        def __len__(self):
            return len(self._text)

    def _create_unicode_buffer(init, size=None):
        if isinstance(init, (int, long)):
            if init < 0 or init > 64 * 1024 * 1024:
                raise ValueError("buffer size out of range")
            return _InertUnicodeBuffer(u"\0" * int(init))
        text = init.decode("utf-8", "replace") if isinstance(init, str) else unicode(init)
        if size is None:
            return _InertUnicodeBuffer(text + u"\0")
        if not isinstance(size, (int, long)) or size < len(text) or size > 64 * 1024 * 1024:
            raise ValueError("buffer size out of range")
        return _InertUnicodeBuffer(text + (u"\0" * (int(size) - len(text))))

    ctypes_util = _types.ModuleType("ctypes.util")
    ctypes_util.find_library = lambda name: None

    ctypes = _types.ModuleType("ctypes")
    _install_inert_ctypes_data(ctypes)
    ctypes.windll = _InertWindowsDLLLoader()
    ctypes.WinDLL = ctypes.windll.LoadLibrary
    ctypes.CDLL = _RestrictedCDLL
    ctypes.PyDLL = _RestrictedPyDLL
    ctypes.LibraryLoader = _RestrictedLibraryLoader
    ctypes.cdll = _RestrictedLibraryLoader(_RestrictedCDLL)
    ctypes.pydll = _RestrictedLibraryLoader(_RestrictedPyDLL)
    ctypes.cast = _inert_cast
    ctypes.sizeof = lambda obj: 0
    ctypes.alignment = lambda obj: 1
    ctypes.addressof = lambda obj: 0
    ctypes.create_unicode_buffer = _create_unicode_buffer
    ctypes.get_errno = lambda: 0
    ctypes.set_errno = lambda value: 0
    ctypes.util = ctypes_util
    ctypes.CFUNCTYPE = lambda *args, **kwargs: _deny(
        "native callback construction is disabled")
    _sys.modules["ctypes"] = ctypes
    _sys.modules["ctypes.util"] = ctypes_util

    stub_names = (
        "_ctypes", "mmap", "resource", "termios",
        "pwd", "grp", "dl", "jnius",
        "storekit", "StoreKit", "coremotion", "CoreMotion",
    )
    if globals().get("_ZS_ANDROID_COMPAT_SOURCE"):
        stub_names = tuple(item for item in stub_names if item != "jnius")
    for name in stub_names:
        module = _types.ModuleType(name)
        module.disabled = True
        _sys.modules[name] = module


def _install_android_compat():
    global _SESSION_ANDROID_COMPAT
    source = globals().get("_ZS_ANDROID_COMPAT_SOURCE")
    if not source:
        return
    platform_mod = __import__("_zs_renpy_platform")
    context = platform_mod.session_context()
    if _SESSION_ANDROID_COMPAT is not None:
        _SESSION_ANDROID_COMPAT.resume(platform_mod, context)
        return
    compat_ns = {"__name__": "_zs_android_compat"}
    eval(compile(source, "<ZS Android compat>", "exec"), compat_ns, compat_ns)
    _SESSION_ANDROID_COMPAT = compat_ns["install"](platform_mod, context)


def _suspend_android_compat():
    if _SESSION_ANDROID_COMPAT is not None:
        try:
            _SESSION_ANDROID_COMPAT.suspend()
        except Exception:
            pass


_DEFAULT_SCREEN_VARIANTS = "large pc"
_SCREEN_VARIANT_NAME = _re.compile(r"\A[A-Za-z0-9_]{1,32}\Z")


def _session_screen_variants(screen_variants):
    pass





    if (not isinstance(screen_variants, basestring) or
            not screen_variants or len(screen_variants) > 255):
        return _DEFAULT_SCREEN_VARIANTS
    names = screen_variants.split(" ")
    if len(names) > 16:
        return _DEFAULT_SCREEN_VARIANTS
    for name in names:
        if _SCREEN_VARIANT_NAME.match(name) is None:
            return _DEFAULT_SCREEN_VARIANTS
    return str(screen_variants)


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
    if not _os.path.isdir(root):
        _os.makedirs(root)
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
    return _os.path.join(root, "screenshot%04d.png")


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


def _private_mp3_stdlib_names(stdlib_root):
    names = set(_sys.builtin_module_names)
    if isinstance(stdlib_root, basestring) and _os.path.isdir(stdlib_root):
        try:
            for entry in _os.listdir(stdlib_root):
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


def _stage_private_mp3_python_packages(game_root, stdlib_root, cache_root):
    pass
    if (
        not isinstance(game_root, basestring)
        or not _os.path.isabs(game_root)
        or not isinstance(cache_root, basestring)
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
    stage_name = "v1-py%d.%d-%d-%d" % (
        major, minor, stat_info.st_size, int(stat_info.st_mtime),
    )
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

    import shutil as _shutil
    import tarfile as _tarfile

    expected_magic = _imp.get_magic()
    stdlib_names = _private_mp3_stdlib_names(stdlib_root)
    lib_prefix_re = _re.compile(r"^lib/python(?:lib)?%d\.\d+/" % (major,))
    tmp_dir = "%s.tmp.%d" % (stage_dir, _os.getpid())

    def ensure_dir(path):
        if _os.path.isdir(path):
            return True
        try:
            _os.makedirs(path)
            return True
        except OSError:
            return _os.path.isdir(path)

    try:
        if not ensure_dir(base_dir):
            return ()
        if _os.path.exists(tmp_dir):
            _shutil.rmtree(tmp_dir, True)
        tmp_site = _os.path.join(tmp_dir, "site-packages")
        tmp_lib = _os.path.join(tmp_dir, "lib")
        if not ensure_dir(tmp_dir):
            return ()

        total_bytes = 0
        extracted_files = 0

        bundle = _tarfile.open(archive, "r:gz")
        try:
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
                stream = bundle.extractfile(member)
                if stream is None:
                    continue
                data = stream.read()
                if lower_rel.endswith((".pyc", ".pyo")):
                    if len(data) < 8 or data[:4] != expected_magic:
                        continue
                if (
                    total_bytes + len(data) > _PRIVATE_MP3_MAX_TOTAL_BYTES
                    or extracted_files >= _PRIVATE_MP3_MAX_FILES
                ):
                    break
                out_path = _os.path.join(target_root, *parts)
                parent_dir = _os.path.dirname(out_path)
                if not ensure_dir(parent_dir) or _os.path.isdir(out_path):
                    continue
                try:
                    output = _BASE_BUILTINS["open"](out_path, "wb")
                    try:
                        output.write(data)
                    finally:
                        output.close()
                except OSError:
                    continue
                total_bytes += len(data)
                extracted_files += 1
        finally:
            bundle.close()

        stamp = _BASE_BUILTINS["open"](_os.path.join(tmp_dir, ".ready"), "wb")
        try:
            stamp.write(b"ok\n")
        finally:
            stamp.close()
        try:
            _os.rename(tmp_dir, stage_dir)
        except OSError:
            if _os.path.isfile(ready_marker):
                _shutil.rmtree(tmp_dir, True)
            else:
                if _os.path.exists(stage_dir):
                    _shutil.rmtree(stage_dir, True)
                _os.rename(tmp_dir, stage_dir)
        return collect_nonempty_dirs(site_dir, lib_dir)
    except Exception:
        try:
            _shutil.rmtree(tmp_dir, True)
        except Exception:
            pass
        return ()


def prepare(
        paths,
        argv,
        project_root,
        stdlib_root,
        cache_root,
        log_root,
        temporary_root,
        writable_root,
        save_root,
        device_idiom,
        preferred_locale,
        screen_variants=None,
        read_roots=None,
        write_roots=None,
        network_allowed=False):
    global _SESSION_CONFIGURATION_FLAGS
    _SESSION_CONFIGURATION_FLAGS = 0
    global _SESSION_ENVIRONMENT
    global _SESSION_DEVICE_IDIOM
    global _SESSION_LOCALE
    global _SESSION_PROJECT_ROOT
    global _SESSION_WRITABLE_ROOT
    global _SESSION_LOG_ROOT
    global _SESSION_FIRST_INTERACTION
    global _SESSION_FIRST_FRAME
    global _SESSION_OWNER_THREAD_ID
    global _ZS_INTERACTION_STEP_COUNT

    if _SESSION_ENVIRONMENT is not None:
        raise RuntimeError("Python 2 session environment is already active")
    _SESSION_ENVIRONMENT = dict(_os.environ)
    _SESSION_DEVICE_IDIOM = int(device_idiom)
    _SESSION_LOCALE = preferred_locale
    _SESSION_PROJECT_ROOT = project_root
    _SESSION_WRITABLE_ROOT = writable_root
    _SESSION_LOG_ROOT = log_root
    _SESSION_FIRST_INTERACTION = False
    _SESSION_FIRST_FRAME = False
    del _zs_recent_interactions[:]
    _ZS_INTERACTION_STEP_COUNT = 0
    owner_thread_id = _threading.current_thread().ident
    if owner_thread_id is None:
        raise RuntimeError("Python 2 session owner thread is unavailable")
    _SESSION_OWNER_THREAD_ID = owner_thread_id

    _install_process_stdlib_ownership(stdlib_root)
    _os.environ.clear()
    _os.environ.update(_SESSION_ENVIRONMENT)
    host_platform = _SESSION_ENVIRONMENT.get("RENPY_PLATFORM", "")
    is_android_host = bool(
        globals().get("_ZS_ANDROID_COMPAT_SOURCE")
        or (isinstance(host_platform, basestring) and host_platform.startswith("android"))
    )
    session_env = {
        
        
        
        "RENPY_VARIANT": _session_screen_variants(screen_variants),
        "RENPY_NO_REDIRECT_STDIO": "1",
        "RENPY_LOG_BASE": log_root,
        "RENPY_SCREENSHOT_PATTERN": _settle_screenshot_root(log_root),
        "TMPDIR": temporary_root,
        "PYTHONDONTWRITEBYTECODE": "1",
    }
    if is_android_host:
        session_env["RENPY_PLATFORM"] = (
            str(host_platform)
            if isinstance(host_platform, basestring) and host_platform.startswith("android")
            else "android-aarch64"
        )
        _os.environ.pop("RENPY_IOS", None)
        _os.environ.pop("PYGAME_IOS", None)
    else:
        session_env["RENPY_PLATFORM"] = "ios-arm64"
        session_env["RENPY_IOS"] = "1"
        session_env["PYGAME_IOS"] = "1"
    _os.environ.update(session_env)
    _project_desktop_environment(_os.environ, writable_root)
    _project_embedded_python_environment(_os.environ, writable_root)
    _sys.path[:] = paths
    private_paths = _stage_private_mp3_python_packages(
        project_root,
        stdlib_root,
        cache_root,
    )
    for extra_path in private_paths:
        if extra_path not in _sys.path:
            _sys.path.append(extra_path)
    _project_embedded_text_encoding(save_root)
    _initialize_embedded_sysconfig(writable_root)
    _project_embedded_render_environment(_os.environ)
    _sys.argv[:] = argv
    _sys.dont_write_bytecode = True
    _tempfile.tempdir = temporary_root
    _install_policy_stubs()
    _install_android_compat()
    _install_restricted_pyobjus()
    _enter_game_working_directory(project_root)
    _install_session_thread_guards()
    if read_roots is None:
        read_roots = (
            stdlib_root, project_root, save_root,
            cache_root, log_root, temporary_root,
        )
    if write_roots is None:
        write_roots = (save_root, cache_root, log_root, temporary_root)
    _install_py27_sandbox_policy(read_roots, write_roots, network_allowed)


def _enter_game_working_directory(project_root):
    pass














    global _SESSION_BASE_WORKING_DIRECTORY
    if _SESSION_BASE_WORKING_DIRECTORY is None:
        _SESSION_BASE_WORKING_DIRECTORY = _os.getcwd()
    if _sys.argv and _sys.argv[0] and not _os.path.isabs(_sys.argv[0]):
        _sys.argv[0] = _os.path.join(_os.getcwd(), _sys.argv[0])
    _os.chdir(project_root)


def _leave_game_working_directory():
    global _SESSION_BASE_WORKING_DIRECTORY
    if _SESSION_BASE_WORKING_DIRECTORY is not None:
        _os.chdir(_SESSION_BASE_WORKING_DIRECTORY)
    _SESSION_BASE_WORKING_DIRECTORY = None


def _project_desktop_environment(environment, writable_root):
    pass
    for name in (
            "HOME", "USERPROFILE", "HOMEPATH", "APPDATA", "LOCALAPPDATA"):
        environment[name] = writable_root
    environment["HOMEDRIVE"] = ""


def _project_embedded_python_environment(environment, writable_root):
    pass
    
    
    
    
    
    environment["PYTHONNOUSERSITE"] = "1"
    environment["PYTHONUSERBASE"] = _os.path.join(
        writable_root,
        ".python-user-base")


def _project_embedded_text_encoding(save_root):
    pass
    
    
    
    
    
    
    import site
    del site
    if callable(_set_default_encoding):
        _set_default_encoding("utf-8")
        
        
        
        
        _sys.setdefaultencoding = _set_default_encoding
    _locale.getpreferredencoding = _embedded_preferred_encoding
    encoding = _locale.getpreferredencoding(False)
    if (
            not isinstance(encoding, str) or
            encoding.lower().replace("_", "-") != "utf-8" or
            _sys.getdefaultencoding().lower().replace("_", "-") != "utf-8"):
        raise RuntimeError(
            "Python 2 embedded text encoding is not byte-string UTF-8")

    
    
    
    
    import io
    probe = _os.path.join(save_root, ".zs-cp27-text-io-probe")
    try:
        with io.open(probe, "w") as handle:
            handle.write(u"UTF-8 \u2713")
        with io.open(probe, "r") as handle:
            if handle.read() != u"UTF-8 \u2713":
                raise RuntimeError(
                    "Python 2 embedded text I/O changed round-trip content")
    finally:
        try:
            _os.unlink(probe)
        except OSError as error:
            if error.errno != _errno.ENOENT:
                raise


def _initialize_embedded_sysconfig(writable_root):
    pass
    import sysconfig

    expected_userbase = _os.path.join(
        writable_root,
        ".python-user-base")
    
    
    
    
    sysconfig._CONFIG_VARS = None
    variables = sysconfig.get_config_vars()
    if variables.get("userbase") != expected_userbase:
        raise RuntimeError(
            "Python 2 embedded sysconfig did not bind the session userbase")

    
    
    
    site = _sys.modules.get("site")
    if site is not None:
        site.ENABLE_USER_SITE = False
        site.USER_BASE = expected_userbase
        site.USER_SITE = None


def _project_embedded_render_environment(environment):
    pass
    
    
    
    
    environment["RENPY_GL_ENVIRON"] = "shader"
    environment["RENPY_GL_RTT"] = "fbo"


def _publish_state(renpy, native, renderer_frame_presented=False):
    try:
        context = renpy.game.context()
        menu = bool(getattr(context, "_menu", False))
    except Exception:
        menu = False
    main_menu = bool(getattr(renpy.store, "main_menu", False))
    auto = bool(getattr(renpy.game.preferences, "afm_enable", False))
    skip = bool(getattr(renpy.config, "skipping", None))
    try:
        exception_screen = (
            renpy.exports.get_screen("_exception") is not None)
    except Exception:
        exception_screen = False
    focus_module = getattr(renpy.display, "focus", None)
    focus_list = getattr(focus_module, "focus_list", ())
    focusable_screen = any(
        getattr(focus, "widget", None) is not None
        for focus in focus_list)
    
    
    
    
    if exception_screen:
        _publish_pending_runtime_exception_if_visible(renpy)
    native._publish_interaction_state(
        auto,
        skip,
        main_menu,
        not main_menu and not menu,
        main_menu and bool(renderer_frame_presented),
        exception_screen,
        focusable_screen)


def _make_host_quit_exception(renpy):
    pass
    exception = renpy.game.QuitException()
    if hasattr(exception, "relaunch"):
        exception.relaunch = False
    if hasattr(exception, "status"):
        exception.status = 0
    return exception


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


def _standard_unread_skip_gate_is_active(renpy, context):
    pass
    if not bool(renpy.config.allow_skipping):
        return False
    
    
    if not bool(getattr(renpy.store, "_skipping", True)):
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
        renpy.display.behavior.run(skip_action)
    finally:
        preferences.skip_unseen = original_skip_unseen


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


def _drain_control(renpy, native):
    bits = native.poll()
    if not isinstance(bits, (int, long)) or bits < 0 or bits & ~_NATIVE_CONTROL_MASK:
        raise RuntimeError("native control returned an invalid mask")
    if bits & _NATIVE_CONTROL_STOP:
        raise _make_host_quit_exception(renpy)
    if bits & (_NATIVE_CONTROL_ENABLE_SKIP_UNREAD | _NATIVE_CONTROL_DISABLE_SKIP_UNREAD):
        _configure_unread_skip_from_controls(renpy, bits, native._notify_skip_blocked_by_unread)
    _queue_host_rollback(renpy, (bits & _NATIVE_CONTROL_ROLLBACK_COUNT_MASK) >> 4)
    if bits & _NATIVE_CONTROL_BACKLOG:
        
        
        
        exports = getattr(renpy, "exports", None)
        store = getattr(renpy, "store", None)
        has_screen = getattr(exports, "has_screen", None)
        show_menu = getattr(store, "ShowMenu", None)
        run_action = getattr(exports, "run", None)
        if (callable(has_screen) and callable(show_menu) and
                callable(run_action) and has_screen("history")):
            run_action(show_menu("history"))
        else:
            notify = getattr(exports, "notify", None)
            if callable(notify):
                notify("This game does not provide a history screen.")
    if bits & _NATIVE_CONTROL_AUTO:
        preferences = renpy.game.preferences
        preferences.afm_enable = not bool(preferences.afm_enable)
        preferences.using_afm_enable = True
    if bits & _NATIVE_CONTROL_SKIP:
        skip_factory = getattr(renpy.store, "Skip", None)
        if callable(skip_factory):
            
            
            action = skip_factory()
            if renpy.display.behavior.is_sensitive(action):
                renpy.display.behavior.run(action)
            elif _standard_unread_skip_gate_is_active(renpy, renpy.game.context()):
                if _unread_skip_gate_is_overridden():
                    _run_skip_with_unread_override(renpy, action)
                else:
                    native._notify_skip_blocked_by_unread()
        elif renpy.config.skipping:
            renpy.config.skipping = None
            renpy.exports.restart_interaction()
        elif (renpy.config.allow_skipping and getattr(renpy.store, "_skipping", True) and
              not renpy.store.main_menu and not getattr(renpy.game.context(), "_menu", False)):
            if (not _standard_unread_skip_gate_is_active(renpy, renpy.game.context()) or
                    _unread_skip_gate_is_overridden()):
                renpy.config.skipping = "slow"
                renpy.exports.restart_interaction()
            else:
                native._notify_skip_blocked_by_unread()


def _install_host_quit_event(renpy, native):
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
        _drain_control(renpy, native)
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


def _install_legacy_audio_lifecycle_guard(renpy):
    pass









    global _SESSION_AUDIO_LIFECYCLE_OWNER
    global _SESSION_AUDIO_LIFECYCLE_ORIGINALS
    global _SESSION_AUDIO_LIFECYCLE_WRAPPERS

    if _SESSION_AUDIO_LIFECYCLE_OWNER is not None:
        raise RuntimeError("Ren'Py audio lifecycle guard is already active")
    audio = getattr(getattr(renpy, "audio", None), "audio", None)
    if audio is None:
        return
    namespace = vars(audio)
    if "global_pause" in namespace:
        return
    pause_all = namespace.get("pause_all")
    unpause_all = namespace.get("unpause_all")
    channels = namespace.get("channels")
    if (not callable(pause_all) or not callable(unpause_all) or
            not isinstance(channels, dict)):
        return

    def guarded_pause_all():
        if not bool(vars(audio).get("pcm_ok", False)):
            return None
        return pause_all()

    def guarded_unpause_all():
        if not bool(vars(audio).get("pcm_ok", False)):
            return None
        return unpause_all()

    audio.pause_all = guarded_pause_all
    audio.unpause_all = guarded_unpause_all
    _SESSION_AUDIO_LIFECYCLE_OWNER = audio
    _SESSION_AUDIO_LIFECYCLE_ORIGINALS = (pause_all, unpause_all)
    _SESSION_AUDIO_LIFECYCLE_WRAPPERS = (
        guarded_pause_all,
        guarded_unpause_all,
    )


def _install_audio_channel_reserve(renpy):
    pass









    global _SESSION_AUDIO_RESERVE_BINDING

    if _SESSION_AUDIO_RESERVE_BINDING is not None:
        raise RuntimeError("Ren'Py audio channel reserve is already active")
    audio = getattr(getattr(renpy, "audio", None), "audio", None)
    if audio is None:
        return
    original = vars(audio).get("init")
    if not callable(original):
        return

    def init(*args, **kwargs):
        namespace = vars(audio)
        
        
        if namespace.get("pcm_ok", False) is None:
            backend = namespace.get("renpysound")
            if backend is None:
                backend = namespace.get("pss")
            reserve = getattr(backend, "queue_depth", None)
            if callable(reserve):
                reserve(_AUDIO_CHANNEL_RESERVE - 1)
        return original(*args, **kwargs)

    audio.init = init
    _SESSION_AUDIO_RESERVE_BINDING = (audio, original, init)


def _restore_audio_channel_reserve():
    global _SESSION_AUDIO_RESERVE_BINDING

    binding = _SESSION_AUDIO_RESERVE_BINDING
    _SESSION_AUDIO_RESERVE_BINDING = None
    if binding is not None:
        owner, original, wrapper = binding
        if vars(owner).get("init") is wrapper:
            owner.init = original


def _restore_legacy_audio_lifecycle_guard():
    global _SESSION_AUDIO_LIFECYCLE_OWNER
    global _SESSION_AUDIO_LIFECYCLE_ORIGINALS
    global _SESSION_AUDIO_LIFECYCLE_WRAPPERS

    owner = _SESSION_AUDIO_LIFECYCLE_OWNER
    originals = _SESSION_AUDIO_LIFECYCLE_ORIGINALS
    wrappers = _SESSION_AUDIO_LIFECYCLE_WRAPPERS
    if owner is not None:
        if not isinstance(originals, tuple) or not isinstance(wrappers, tuple):
            raise RuntimeError("Ren'Py audio lifecycle guard lost its baseline")
        for name, original, wrapper in zip(
                ("pause_all", "unpause_all"), originals, wrappers):
            if vars(owner).get(name) is wrapper:
                setattr(owner, name, original)
    _SESSION_AUDIO_LIFECYCLE_OWNER = None
    _SESSION_AUDIO_LIFECYCLE_ORIGINALS = None
    _SESSION_AUDIO_LIFECYCLE_WRAPPERS = None


def _publish_startup_progress(stage, completed_units, total_units, flags):
    publisher = _PROCESS_STARTUP_PUBLISHER
    if not callable(publisher):
        return False
    try:
        publisher(stage, completed_units, total_units, _STARTUP_COLD | flags)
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

_MISSING_PICKLED_MODULE = _re.compile(r"^No module named (?P<name>[\w.]+)$")


def _script_load_failure_reason(renpy, script, compiled, sources, directory, name):
    pass





    try:
        if isinstance(sources, basestring):
            sources = (sources,)
        if directory is not None and any(
                _os.path.exists(_os.path.join(directory, name + source)) for source in sources):
            return None
        if directory is None:
            stream = renpy.loader.load(name + compiled)
        else:
            stream = open(_os.path.join(directory, name + compiled), "rb")
        try:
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
            if not callable(loads):
                import cPickle
                loads = cPickle.loads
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
                except ImportError as error:
                    match = _MISSING_PICKLED_MODULE.match(str(error))
                    missing = match.group("name") if match else ""
                else:
                    return None
                
                
                if missing.split(".")[0] != "renpy":
                    return None
                return ("It needs %s, which Ren'Py %s does not have: the game "
                        "was built with a modified Ren'Py engine that "
                        "ZScripter cannot run." % (missing, renpy.version_only))
        finally:
            stream.close()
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
            raise Exception(message + " " + reason)

    owner.load_appropriate_file = load_appropriate_file
    _SESSION_SCRIPT_LOAD_REASONS = (owner, original, load_appropriate_file)


def _is_unrpyc_decompiler_stub(entry):
    if not (isinstance(entry, tuple) and len(entry) == 2):
        return False
    base_dir, rel_path = entry[1], entry[0]
    if not isinstance(rel_path, basestring):
        return False
    basename = _os.path.basename(rel_path.replace("\\", "/")).lower()
    if basename not in ("un.rpyc", "un.rpymc"):
        return False
    raw = None
    if isinstance(base_dir, basestring) and base_dir:
        candidate = _os.path.join(base_dir, rel_path)
        try:
            stream = _RAW_BUILTIN_OPEN(candidate, "rb")
            try:
                raw = stream.read(131072)
            finally:
                stream.close()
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
        if raw.startswith("RENPY RPC2") and len(raw) >= 22:
            _, start, length = _struct.unpack("<III", raw[10:22])
            if 0 < start < len(raw):
                payload = _zlib.decompress(raw[start:start + length])
        else:
            payload = _zlib.decompress(raw)
    except Exception:
        payload = raw
    return (
        "FakePackage" in payload or
        "unrpyc" in payload or
        "decompile_rpyc" in payload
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
    if _SESSION_IOS_STEAM_BINDING is not None:
        raise RuntimeError("iOS Steam guard is already active")
    if not (getattr(renpy, "ios", False) or getattr(renpy, "android", False)):
        return
    import types
    owner = renpy.python
    original = getattr(owner, "py_exec_bytecode", None)
    if original is None:
        return

    def unavailable():
        return None

    inert = unavailable.__code__

    def execute(bytecode, *args, **kwargs):
        if getattr(bytecode, "co_filename", "").replace("\\", "/").endswith("00steam.rpy"):
            constants = bytecode.co_consts
            names = set(value.co_name for value in constants if isinstance(value, types.CodeType))
            if "steam_preinit" in names and "steam_init" in names:
                replacements = []
                for value in constants:
                    if (isinstance(value, types.CodeType)
                            and value.co_name in ("steam_preinit", "steam_init")
                            and not value.co_freevars):
                        value = types.CodeType(
                            inert.co_argcount, inert.co_nlocals, inert.co_stacksize,
                            inert.co_flags, inert.co_code, inert.co_consts,
                            inert.co_names, inert.co_varnames, value.co_filename,
                            value.co_name, value.co_firstlineno, inert.co_lnotab,
                            (), ())
                    replacements.append(value)
                bytecode = types.CodeType(
                    bytecode.co_argcount, bytecode.co_nlocals, bytecode.co_stacksize,
                    bytecode.co_flags, bytecode.co_code, tuple(replacements),
                    bytecode.co_names, bytecode.co_varnames, bytecode.co_filename,
                    bytecode.co_name, bytecode.co_firstlineno, bytecode.co_lnotab,
                    bytecode.co_freevars, bytecode.co_cellvars)
        return original(bytecode, *args, **kwargs)

    owner.py_exec_bytecode = execute
    _SESSION_IOS_STEAM_BINDING = (owner, original, execute)


def _restore_ios_steam_guard():
    global _SESSION_IOS_STEAM_BINDING

    binding = _SESSION_IOS_STEAM_BINDING
    _SESSION_IOS_STEAM_BINDING = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("py_exec_bytecode") is wrapper:
        owner.py_exec_bytecode = original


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
    baseline = _ENGINE_PYGAME_BASELINE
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
    if len(header) >= 12 and header[:4] == "RIFF" and header[8:12] == "WEBP":
        return ".webp"
    if header.startswith("\xff\xd8\xff"):
        return ".jpg"
    if header.startswith("\x89PNG\r\n\x1a\n"):
        return ".png"
    if header.startswith(("GIF87a", "GIF89a")):
        return ".gif"
    if header.startswith("BM"):
        return ".bmp"
    if len(header) >= 12 and header[4:8] == "ftyp" and "avif" in header[8:16]:
        return ".avif"
    return None


def _install_session_runtime_compat(renpy):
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
        import linecache as _linecache
        orig_getline = getattr(_linecache, "getline", None)
        if callable(orig_getline):
            def safe_getline(filename, lineno, module_globals=None):
                if isinstance(filename, basestring):
                    lower = filename.lower()
                    if lower.endswith((".rpyc", ".rpymc", ".pyc", ".pyo", ".rpa")):
                        return ""
                line = orig_getline(filename, lineno, module_globals)
                if isinstance(line, basestring) and "\x00" in line:
                    return ""
                return line
            bind(_linecache, "getline", safe_getline)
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
                            isinstance(val[0], (int, long)) and not isinstance(val[0], bool) and
                            isinstance(val[1], (int, long)) and not isinstance(val[1], bool) and
                            val[0] >= 0 and val[1] >= 0):
                        expected = getattr(defaults, key, None) if defaults is not None else None
                        if isinstance(expected, (int, long, float)) or key in (
                                "afm_time", "text_cps", "cps", "afm_after_click",
                                "voice_sustain", "fade_music"):
                            try:
                                setattr(self, key, float("%d.%d" % (val[0], val[1])))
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
        sock_mod = _sys.modules.get("socket")
        if sock_mod is not None and callable(getattr(sock_mod, "setdefaulttimeout", None)):
            prev_default = sock_mod.getdefaulttimeout()
            sock_mod.setdefaulttimeout(_SESSION_SOCKET_TIMEOUT_SECONDS)
            _SESSION_SOCKET_GUARD = (sock_mod, prev_default)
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


def _restore_session_runtime_compat():
    global _SESSION_SOCKET_GUARD

    guard = _SESSION_SOCKET_GUARD
    _SESSION_SOCKET_GUARD = None
    if guard is not None:
        sock_mod, prev_default = guard
        try:
            sock_mod.setdefaulttimeout(prev_default)
        except Exception:
            pass

    for container, item in reversed(_SESSION_RUNTIME_COMPAT_CALLBACKS):
        try:
            if isinstance(container, list):
                container[:] = [cb for cb in container if cb is not item]
        except Exception:
            pass
    del _SESSION_RUNTIME_COMPAT_CALLBACKS[:]

    for mod_name, mod_obj in reversed(_SESSION_RUNTIME_COMPAT_MODULES):
        if _sys.modules.get(mod_name) is mod_obj:
            _sys.modules.pop(mod_name, None)
    del _SESSION_RUNTIME_COMPAT_MODULES[:]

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
    del _SESSION_RUNTIME_COMPAT_BINDINGS[:]


def _install_session_thread_guards():
    global _SESSION_TEARDOWN_ACTIVE
    _restore_session_thread_guards()
    _SESSION_TEARDOWN_ACTIVE = False
    slice_sec = 0.15

    orig_sleep = _time.sleep
    def interruptible_sleep(seconds):
        ident = _threading.current_thread().ident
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
        deadline = _time.time() + remaining
        while True:
            if _SESSION_TEARDOWN_ACTIVE:
                raise SystemExit(0)
            left = deadline - _time.time()
            if left <= 0:
                return None
            orig_sleep(min(slice_sec, left))
    _time.sleep = interruptible_sleep
    _SESSION_THREAD_GUARD_BINDINGS.append((_time, "sleep", orig_sleep, interruptible_sleep))

    cond_cls = getattr(_threading, "_Condition", None)
    if cond_cls is not None:
        orig_cond_wait = cond_cls.wait
        allocate_lock = getattr(_threading, "_allocate_lock", None)
        def interruptible_cond_wait(self, timeout=None):
            ident = _threading.current_thread().ident
            if ident == _SESSION_OWNER_THREAD_ID or ident in _BASE_THREAD_IDS:
                return orig_cond_wait(self, timeout)
            if _SESSION_TEARDOWN_ACTIVE:
                raise SystemExit(0)
            waiters = getattr(self, "_Condition__waiters", None)
            if allocate_lock is None or waiters is None:
                return orig_cond_wait(self, timeout)
            if not self._is_owned():
                raise RuntimeError("cannot wait on un-acquired lock")
            waiter = allocate_lock()
            waiter.acquire()
            waiters.append(waiter)
            saved_state = self._release_save()
            gotit = False
            try:
                deadline = None if timeout is None else (_time.time() + float(timeout))
                delay = 0.0005
                while True:
                    gotit = waiter.acquire(0)
                    if gotit:
                        break
                    if _SESSION_TEARDOWN_ACTIVE:
                        raise SystemExit(0)
                    if deadline is not None:
                        remaining = deadline - _time.time()
                        if remaining <= 0:
                            break
                        delay = min(delay * 2, remaining, 0.05)
                    else:
                        delay = min(delay * 2, 0.05)
                    orig_sleep(delay)
                if not gotit:
                    try:
                        waiters.remove(waiter)
                    except ValueError:
                        pass
            except BaseException:
                if not gotit:
                    try:
                        waiters.remove(waiter)
                    except ValueError:
                        pass
                raise
            finally:
                self._acquire_restore(saved_state)
        cond_cls.wait = interruptible_cond_wait
        _SESSION_THREAD_GUARD_BINDINGS.append((cond_cls, "wait", orig_cond_wait, interruptible_cond_wait))

    event_cls = getattr(_threading, "_Event", None)
    if event_cls is not None:
        orig_event_wait = event_cls.wait
        def interruptible_event_wait(self, timeout=None):
            ident = _threading.current_thread().ident
            if ident == _SESSION_OWNER_THREAD_ID or ident in _BASE_THREAD_IDS:
                return orig_event_wait(self, timeout)
            if _SESSION_TEARDOWN_ACTIVE:
                raise SystemExit(0)
            deadline = None if timeout is None else (_time.time() + float(timeout))
            while True:
                if _SESSION_TEARDOWN_ACTIVE:
                    raise SystemExit(0)
                if deadline is None:
                    step = slice_sec
                else:
                    left = deadline - _time.time()
                    if left <= 0:
                        return self.isSet()
                    step = min(slice_sec, left)
                if orig_event_wait(self, step):
                    return True
        event_cls.wait = interruptible_event_wait
        _SESSION_THREAD_GUARD_BINDINGS.append((event_cls, "wait", orig_event_wait, interruptible_event_wait))


def _wake_session_threads_for_teardown():
    global _SESSION_TEARDOWN_ACTIVE
    _SESSION_TEARDOWN_ACTIVE = True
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
    del _SESSION_THREAD_GUARD_BINDINGS[:]


def _restore_script_load_failure_reasons():
    global _SESSION_SCRIPT_LOAD_REASONS

    binding = _SESSION_SCRIPT_LOAD_REASONS
    _SESSION_SCRIPT_LOAD_REASONS = None
    if binding is None:
        return
    owner, original, wrapper = binding
    if vars(owner).get("load_appropriate_file") is wrapper:
        owner.load_appropriate_file = original


_PARSE_ERRORS_LEAD = "Ren'Py could not read the game's script, so the game cannot start:"


def _parse_errors_report(errors):
    pass
    shown = []
    for error in errors[:3]:
        if not isinstance(error, str):
            error = error.encode("utf-8", "replace")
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
            namespace = getattr(reporter, "func_globals", None)
            if not (isinstance(namespace, dict) and "__zs_reported_exception__" in namespace):
                inner = getattr(reporter, "_zs_original_report_exception", None)
                namespace = getattr(inner, "func_globals", None)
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


def _foreign_save_reason(renpy, data, error):
    pass






    match = _MISSING_PICKLED_MODULE.match(str(error))
    if match is None:
        return None
    missing = match.group("name")
    if isinstance(data, str):
        found = _re.search(
            r"c((?:[A-Za-z_]\w*\.)*" + _re.escape(missing) + r")\n", data)
        if found is not None:
            missing = found.group(1)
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
        except ImportError as error:
            reason = _foreign_save_reason(renpy, data, error)
            if reason is None:
                raise
            raise Exception(reason)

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




_ARCHIVE_BUILDER_MARK = b"Made with Ren'Py."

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
        known = getattr(getattr(renpy, "loader", None), "archive_handlers", None)
        
        headers = list(_ARCHIVE_OFFSET_HEADERS) + [b"RPA-1.0", b"ALT-1.0 "]
        if isinstance(known, list):
            for handler in known:
                try:
                    headers.extend(handler.get_supported_headers())
                except Exception:
                    pass
        headers = tuple(header for header in headers if isinstance(header, bytes))
        gamedir = renpy.config.gamedir
        for prefix in renpy.config.archives:
            for extension in (".rpa", ".rpi"):
                try:
                    path = renpy.loader.transfn(prefix + extension)
                except Exception:
                    continue
                if not _os.path.isfile(path):
                    continue
                with open(path, "rb") as stream:
                    head = stream.read(64)
                name = _os.path.relpath(path, _os.path.dirname(gamedir))
                if head.startswith(headers):
                    truncation = _archive_truncation(path, head) if failed else None
                    if truncation is not None:
                        return _incomplete_archive_reason(name, truncation)
                    continue
                if _ARCHIVE_BUILDER_MARK not in head:
                    continue
                return ("Could not load %s: it is not an archive Ren'Py %s "
                        "can read: the game ships a modified or protected "
                        "Ren'Py engine that ZScripter cannot run." % (
                            name, renpy.version_only))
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
        except Exception:
            reason = _archive_index_failure_reason(renpy, True)
            if reason is None:
                raise
            raise Exception(reason)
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
    with open(_os.path.join(engine, "vc_version.py"), "r") as stream:
        shipped = _re.search(r"(?m)^vc_version\s*=\s*(\d+)", stream.read(4096))
    if shipped is None or int(shipped.group(1)) != int(renpy.vc_version):
        return False
    source = _os.path.join(engine, "config.py")
    if _os.path.isfile(source):
        with open(source, "r") as stream:
            return _re.search(
                r"(?m)^" + _re.escape(name) + r"\s*=", stream.read(4 << 20)) is not None
    
    size = len(name)
    marker = bytes(bytearray([0x74, size & 255, size >> 8 & 255, 0, 0])) + name.encode("ascii")
    for compiled in ("config.pyo", "config.pyc"):
        path = _os.path.join(engine, compiled)
        if _os.path.isfile(path):
            with open(path, "rb") as stream:
                return marker in stream.read(4 << 20)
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


def _take_startup_publisher(native):
    global _PROCESS_STARTUP_PUBLISHER
    publisher = getattr(native, "_publish_startup_progress", None)
    if callable(publisher):
        if (_PROCESS_STARTUP_PUBLISHER is not None and
                _PROCESS_STARTUP_PUBLISHER is not publisher):
            raise RuntimeError(
                "native Ren'Py startup publisher identity changed")
        _PROCESS_STARTUP_PUBLISHER = publisher
        delattr(native, "_publish_startup_progress")
    else:
        publisher = _PROCESS_STARTUP_PUBLISHER
    if not callable(publisher):
        raise RuntimeError("native Ren'Py startup publisher is unavailable")
    if hasattr(native, "_publish_startup_progress"):
        raise RuntimeError("native Ren'Py startup publisher remained exposed")
    return publisher


def _take_runtime_exception_publisher(native):
    global _PROCESS_RUNTIME_EXCEPTION_PUBLISHER
    publisher = getattr(native, "_publish_runtime_exception", None)
    if callable(publisher):
        if (
                _PROCESS_RUNTIME_EXCEPTION_PUBLISHER is not None and
                _PROCESS_RUNTIME_EXCEPTION_PUBLISHER is not publisher):
            raise RuntimeError(
                "native Ren'Py exception publisher identity changed")
        _PROCESS_RUNTIME_EXCEPTION_PUBLISHER = publisher
        delattr(native, "_publish_runtime_exception")
    else:
        publisher = _PROCESS_RUNTIME_EXCEPTION_PUBLISHER
    if not callable(publisher):
        raise RuntimeError(
            "native Ren'Py exception publisher is unavailable")
    if hasattr(native, "_publish_runtime_exception"):
        raise RuntimeError(
            "native Ren'Py exception publisher remained exposed")
    return publisher


def _take_native_media_cleanup(native):
    pass
    global _PROCESS_NATIVE_MEDIA_CLEANUP
    cleanup = getattr(native, "_cleanup_media", None)
    if callable(cleanup):
        if (
                _PROCESS_NATIVE_MEDIA_CLEANUP is not None and
                _PROCESS_NATIVE_MEDIA_CLEANUP is not cleanup):
            raise RuntimeError(
                "native Ren'Py media cleanup identity changed")
        _PROCESS_NATIVE_MEDIA_CLEANUP = cleanup
        delattr(native, "_cleanup_media")
    else:
        cleanup = _PROCESS_NATIVE_MEDIA_CLEANUP
    if not callable(cleanup):
        raise RuntimeError(
            "native Ren'Py media cleanup is unavailable")
    if hasattr(native, "_cleanup_media"):
        raise RuntimeError(
            "native Ren'Py media cleanup remained exposed")
    return cleanup


def _exception_text(value):
    if isinstance(value, unicode):
        return value
    if isinstance(value, str):
        return value.decode("utf-8", "replace")
    if isinstance(value, (tuple, list)):
        return u"".join(_exception_text(item) for item in value)
    try:
        return unicode(value)
    except Exception:
        return u""


def _zs_safe_text(value, limit=512):
    if value is None:
        return None
    try:
        if isinstance(value, bytes):
            text = value.decode("utf-8", "replace")
        else:
            text = u"%s" % (value,)
    except Exception:
        try:
            text = repr(value)
        except Exception:
            return u""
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
    project_root = globals().get("_SESSION_PROJECT_ROOT")
    for raw, token in (
        (gamedir, u"<game>/game"),
        (basedir, u"<game>"),
        (project_root, u"<game>"),
        (savedir, u"<save>"),
        (log_root, u"<cache>"),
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
        out = _ZS_HOST_PATH_RE.sub(u"<host>", out)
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
                "file": _zs_relativize_path(filename, renpy) or u"",
                "line": int(lineno) if isinstance(lineno, int) else 0,
                "name": _zs_safe_text(func_name, 128) or u"",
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
                            "file": _zs_relativize_path(item[0], renpy) or u"",
                            "line": int(item[1]) if isinstance(item[1], int) else 0,
                            "name": _zs_safe_text(item[2], 128) or u"",
                        })
        except Exception:
            pass
    return frames


def _zs_build_machine_state_snapshot(renpy, safepoint="mailbox", exception_info=None):
    vi = getattr(_sys, "version_info", (2, 7, 0))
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
                    "script": active_script or u"",
                    "label": active_label or u"",
                    "pc": 0,
                    "line": active_line,
                })
            for ret_item in reversed(top["returnStack"]):
                if len(call_stack) >= 32:
                    break
                call_stack.append({
                    "script": u"",
                    "label": ret_item or u"",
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
                "script": _zs_relativize_path(frame.get("file"), renpy) or u"",
                "label": _zs_safe_text(frame.get("name"), 128) or u"",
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
            "script": item.get("file") or u"",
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
        for obj_name, obj in (("store", store), ("persistent", getattr(game, "persistent", None))):
            if obj is None:
                continue
            odict = getattr(obj, "__dict__", None)
            if not isinstance(odict, dict):
                continue
            if obj_name == "store":
                store_key_count = len(odict)
            else:
                persistent_key_count = len(odict)
            for k, v in list(odict.items()):
                if isinstance(k, (str, bytes)) and k.startswith("_"):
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
                        tname = type(v).__name__
                        if tname == "unicode":
                            string_var_count += 1
                        elif tname == "long":
                            numeric_var_count += 1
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
                        qname = _os.path.basename(_zs_safe_text(raw_fn, 256) or u"")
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
                    bname = _os.path.basename(_zs_safe_text(entry[2], 256) or u"")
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
                    bname = _os.path.basename(_zs_safe_text(raw, 256) or u"")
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
    if not log_root or not _os.path.isdir(log_root):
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
    pass
    global _SESSION_PENDING_RUNTIME_EXCEPTION
    try:
        if len(exception_details) == 1:
            traceback_exception = exception_details[0]
            formatter = getattr(
                traceback_exception,
                "format_exception_only",
                None)
            formatted = formatter() if callable(formatter) else traceback_exception
            summary = _exception_text(formatted).strip()
            details = _exception_text(
                getattr(traceback_exception, "full", None) or
                getattr(traceback_exception, "simple", None) or
                summary)
        elif len(exception_details) == 3:
            short, full, unused_traceback_filename = exception_details
            del unused_traceback_filename
            short = _exception_text(short)
            full = _exception_text(full)
            summary = next(
                (line.strip() for line in reversed(short.splitlines())
                 if line.strip()),
                u"")
            details = full.strip() or short.strip() or summary
        else:
            raise TypeError("unsupported Ren'Py exception callback signature")
    except Exception:
        summary = u"Ren'Py reported a runtime exception."
        details = summary
    summary = summary.strip()[:4096] or (
        u"Ren'Py reported a runtime exception.")
    details = details.strip() or summary
    if len(details) > 128 * 1024:
        details = details[:128 * 1024] + u"\n[diagnostic truncated]"
    _SESSION_PENDING_RUNTIME_EXCEPTION = (
        summary.encode("utf-8"),
        details.encode("utf-8"))
    try:
        renpy = _sys.modules.get("renpy")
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
    try:
        exception_screen = renpy.exports.get_screen("_exception")
        visible = exception_screen is not None
    except Exception:
        visible = False
    if not visible:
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
                "message": pending[0] if pending else u"Runtime exception visible",
                "frames": _zs_extract_exception_frames(getattr(renpy.store, "te", None), renpy),
            },
        )
    except Exception:
        pass
    if not callable(_PROCESS_RUNTIME_EXCEPTION_PUBLISHER):
        return
    try:
        _PROCESS_RUNTIME_EXCEPTION_PUBLISHER(*pending)
    except Exception:
        return
    _SESSION_PENDING_RUNTIME_EXCEPTION = _PUBLISHED_RUNTIME_EXCEPTION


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
        pygame = _canonical_pygame()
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
    pygame = _canonical_pygame()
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


def _install_first_draw_probe(renpy, native, startup_publisher):
    global _SESSION_DRAW_SCREEN_OWNER
    global _SESSION_DRAW_SCREEN_ORIGINAL
    global _SESSION_DRAW_SCREEN_WRAPPER

    if _SESSION_DRAW_SCREEN_OWNER is not None:
        raise RuntimeError("Python 2 first-draw probe is already active")
    owner = renpy.display.core.Interface
    original = vars(owner).get("draw_screen")
    if not callable(original):
        raise RuntimeError("Python 2 Interface.draw_screen is unavailable")
    pending = [True]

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
                startup_publisher(
                    _STARTUP_STAGE_FIRST_FRAME,
                    diagnostic_draws[0], diagnostic_draws[0],
                    _STARTUP_STAGE_COMPLETED | _STARTUP_FIRST_FRAME,
                )
            try:
                _publish_state(
                    renpy,
                    native,
                    renderer_frame_presented=True)
            except Exception:
                pass
        if pending[0] and drew and _SESSION_FIRST_INTERACTION:
            pending[0] = False
            _SESSION_FIRST_FRAME = True
            startup_publisher(
                _STARTUP_STAGE_FIRST_FRAME,
                1,
                1,
                _STARTUP_COLD |
                    _STARTUP_STAGE_COMPLETED |
                    _STARTUP_FIRST_FRAME)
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
    if owner is not None and original is not None:
        owner.draw_screen = original
    _SESSION_DRAW_SCREEN_OWNER = None
    _SESSION_DRAW_SCREEN_ORIGINAL = None
    _SESSION_DRAW_SCREEN_WRAPPER = None


def _install_missing_font_fallback(renpy):
    pass
    global _ENGINE_FONT_LOADER_OWNER
    global _ENGINE_FONT_LOADER_ORIGINAL
    global _ENGINE_FONT_LOADER_WRAPPER

    loader = getattr(renpy, "loader", None)
    if loader is None:
        raise RuntimeError("Ren'Py loader is unavailable")
    if _ENGINE_FONT_LOADER_OWNER is loader:
        if not callable(_ENGINE_FONT_LOADER_WRAPPER):
            raise RuntimeError("Ren'Py font fallback wrapper is unavailable")
        loader.load = _ENGINE_FONT_LOADER_WRAPPER
        return
    if _ENGINE_FONT_LOADER_OWNER is not None:
        raise RuntimeError("Ren'Py font fallback crossed an exact engine boundary")
    original = getattr(loader, "load", None)
    if not callable(original):
        raise RuntimeError("Ren'Py resource loader is unavailable")

    def load_with_missing_font_fallback(name, *args, **kwargs):
        try:
            return original(name, *args, **kwargs)
        except (IOError, OSError):
            if not isinstance(name, basestring):
                raise
            normalized = name.lower().split("?", 1)[0]
            if not normalized.endswith((".ttf", ".otf", ".ttc")):
                raise
            if normalized.rsplit("/", 1)[-1] == "dejavusans.ttf":
                raise
            return original("DejaVuSans.ttf", *args, **kwargs)

    _ENGINE_FONT_LOADER_OWNER = loader
    _ENGINE_FONT_LOADER_ORIGINAL = original
    _ENGINE_FONT_LOADER_WRAPPER = load_with_missing_font_fallback
    loader.load = load_with_missing_font_fallback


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
    if not isinstance(payload, basestring) or len(payload) < 36:
        return None

    upper = min(64, len(payload) - 24)
    for header_length in range(11, upper + 1):
        header = payload[:header_length]
        printable = True
        for value in header:
            numeric = value if isinstance(value, int) else ord(value)
            if numeric < 0x20 or numeric > 0x7e:
                printable = False
                break
        if not header or not printable:
            continue
        position = header_length
        entries = {}
        valid = False
        for unused in range(32):
            if position + 12 > len(payload):
                break
            try:
                slot, start, length = struct_module.unpack(
                    "<III",
                    payload[position:position + 12])
            except Exception:
                break
            position += 12
            if slot == 0:
                valid = bool(entries)
                break
            if (
                    slot in entries or
                    start < position or
                    length == 0 or
                    start > len(payload) or
                    length > len(payload) - start):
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


def _install_alternate_rpyc_reader(renpy):
    global _ENGINE_SCRIPT_READER_OWNER
    global _ENGINE_SCRIPT_READER_ORIGINAL
    global _ENGINE_SCRIPT_READER_WRAPPER

    script_module = _sys.modules.get("renpy.script")
    owner = getattr(script_module, "Script", None)
    if owner is None:
        return
    if _ENGINE_SCRIPT_READER_OWNER is owner:
        owner.read_rpyc_data = _ENGINE_SCRIPT_READER_WRAPPER
        return
    if _ENGINE_SCRIPT_READER_OWNER is not None:
        raise RuntimeError("Python 2 RPYC reader crossed an engine boundary")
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

    _ENGINE_SCRIPT_READER_OWNER = owner
    _ENGINE_SCRIPT_READER_ORIGINAL = original
    _ENGINE_SCRIPT_READER_WRAPPER = read_rpyc_data
    owner.read_rpyc_data = read_rpyc_data


def _compiled_script_project_root(renpy):
    del renpy
    project_root = _SESSION_PROJECT_ROOT
    if (
            not isinstance(project_root, basestring) or
            not _os.path.isabs(project_root) or
            not isinstance(_SESSION_WRITABLE_ROOT, basestring) or
            not _os.path.isabs(_SESSION_WRITABLE_ROOT)):
        raise RuntimeError(
            "Python 2 compiled-script writable project is unavailable")
    project_root = _os.path.realpath(project_root)
    writable_root = _os.path.realpath(_SESSION_WRITABLE_ROOT)
    if not (
            project_root == writable_root or
            project_root.startswith(writable_root + _os.sep)):
        raise RuntimeError(
            "Python 2 compiled-script project escaped its writable root")
    return project_root


def _discard_incomplete_compiled_scripts(renpy):
    pass
    game_root = _compiled_script_project_root(renpy)
    for directory, subdirectories, filenames in _os.walk(game_root):
        subdirectories[:] = [
            name for name in subdirectories
            if not _os.path.islink(_os.path.join(directory, name))
        ]
        for name in filenames:
            path = _os.path.join(directory, name)
            if _os.path.islink(path):
                continue
            if (
                    name.startswith(".") and
                    ".zscripter-rpyc-partial-" in name):
                _os.unlink(path)
                continue
            if name.endswith(".rpyc"):
                source = path[:-1]
            elif name.endswith(".rpymc"):
                source = path[:-1]
            else:
                continue
            if (
                    _os.path.isfile(source) and
                    not _os.path.islink(source) and
                    _os.path.getsize(path) < 17):
                
                
                
                
                _os.unlink(path)


def _install_atomic_compiled_script_writer(renpy):
    pass
    global _SESSION_SCRIPT_FILE_OWNER
    global _SESSION_SCRIPT_FILE_ORIGINAL
    global _SESSION_SCRIPT_FILE_WRAPPER
    global _SESSION_SCRIPT_FILE_HAD_BINDING

    if _SESSION_SCRIPT_FILE_OWNER is not None:
        raise RuntimeError(
            "Python 2 compiled-script writer is already active")
    script_module = _sys.modules.get("renpy.script")
    if script_module is None:
        raise RuntimeError("Python 2 script module is unavailable")
    namespace = vars(script_module)
    had_binding = "file" in namespace
    original = namespace.get("file", _builtin.file)
    if not callable(original):
        raise RuntimeError(
            "Python 2 compiled-script file constructor is unavailable")
    game_root = _compiled_script_project_root(renpy)

    class AtomicCompiledScriptFile(object):
        def __init__(self, stream, temporary_path, target_path):
            self._stream = stream
            self._temporary_path = temporary_path
            self._target_path = target_path
            self._closed = False

        def __getattr__(self, name):
            return getattr(self._stream, name)

        def __enter__(self):
            return self

        def __exit__(self, error_type, error, traceback):
            del error, traceback
            if error_type is None:
                self.close()
            else:
                self._discard()
            return False

        def _discard(self):
            if self._closed:
                return
            self._closed = True
            try:
                self._stream.close()
            finally:
                try:
                    _os.unlink(self._temporary_path)
                except OSError:
                    pass

        def close(self):
            if self._closed:
                return
            try:
                self._stream.flush()
                self._stream.close()
                _os.rename(self._temporary_path, self._target_path)
            except Exception:
                self._discard()
                raise
            self._closed = True

        def __del__(self):
            self._discard()

    def open_script_file(name, mode="r", *args, **kwargs):
        is_compiled_write = (
            isinstance(name, basestring) and
            isinstance(mode, basestring) and
            mode.startswith("w") and
            name.lower().endswith((".rpyc", ".rpymc")))
        if not is_compiled_write:
            return original(name, mode, *args, **kwargs)
        target = _os.path.realpath(name)
        if not (
                target == game_root or
                target.startswith(game_root + _os.sep)):
            raise RuntimeError(
                "Python 2 compiled-script write escaped the game project")
        directory = _os.path.dirname(target)
        descriptor, temporary_path = _tempfile.mkstemp(
            prefix="." + _os.path.basename(target) +
            ".zscripter-rpyc-partial-",
            dir=directory)
        _os.close(descriptor)
        try:
            stream = original(temporary_path, mode, *args, **kwargs)
        except Exception:
            try:
                _os.unlink(temporary_path)
            except OSError:
                pass
            raise
        return AtomicCompiledScriptFile(
            stream,
            temporary_path,
            target)

    _SESSION_SCRIPT_FILE_OWNER = script_module
    _SESSION_SCRIPT_FILE_ORIGINAL = original
    _SESSION_SCRIPT_FILE_WRAPPER = open_script_file
    _SESSION_SCRIPT_FILE_HAD_BINDING = had_binding
    namespace["file"] = open_script_file


def _restore_atomic_compiled_script_writer():
    global _SESSION_SCRIPT_FILE_OWNER
    global _SESSION_SCRIPT_FILE_ORIGINAL
    global _SESSION_SCRIPT_FILE_WRAPPER
    global _SESSION_SCRIPT_FILE_HAD_BINDING

    owner = _SESSION_SCRIPT_FILE_OWNER
    original = _SESSION_SCRIPT_FILE_ORIGINAL
    wrapper = _SESSION_SCRIPT_FILE_WRAPPER
    if owner is not None:
        namespace = vars(owner)
        if namespace.get("file") is not wrapper:
            raise RuntimeError(
                "Python 2 compiled-script writer changed identity")
        if _SESSION_SCRIPT_FILE_HAD_BINDING:
            namespace["file"] = original
        else:
            namespace.pop("file", None)
    _SESSION_SCRIPT_FILE_OWNER = None
    _SESSION_SCRIPT_FILE_ORIGINAL = None
    _SESSION_SCRIPT_FILE_WRAPPER = None
    _SESSION_SCRIPT_FILE_HAD_BINDING = False


def _install_keyed_rpa2_reader(renpy):
    global _ENGINE_RPA2_READER_OWNER
    global _ENGINE_RPA2_READER_ORIGINAL
    global _ENGINE_RPA2_READER_WRAPPER

    loader = _sys.modules.get("renpy.loader")
    owner = getattr(loader, "RPAv2ArchiveHandler", None)
    if owner is None:
        return
    if _ENGINE_RPA2_READER_OWNER is owner:
        owner.read_index = staticmethod(_ENGINE_RPA2_READER_WRAPPER)
        return
    if _ENGINE_RPA2_READER_OWNER is not None:
        raise RuntimeError("Python 2 RPA-2 reader crossed an engine boundary")
    original = getattr(owner, "read_index", None)
    if not callable(original):
        return

    def read_index(infile):
        try:
            infile.seek(0)
            header = infile.readline(80)
        except Exception:
            return original(infile)
        try:
            header_text = header.decode("ascii")
        except Exception:
            header_text = header
        match = _re.match(
            r"^RPA-2\.0 ([0-9a-fA-F]{16}) ([0-9a-fA-F]{8})\r?\n$",
            header_text)
        if match is None:
            infile.seek(0)
            return original(infile)
        offset = int(match.group(1), 16)
        key = int(match.group(2), 16)
        infile.seek(offset)
        index = vars(loader)["loads"](
            vars(loader)["zlib"].decompress(infile.read()))
        if not isinstance(index, dict):
            raise ValueError("keyed RPA-2 index is not a dictionary")
        start_to_bytes = vars(loader).get(
            "start_to_bytes",
            lambda value: value)
        for name, entries in tuple(index.items()):
            converted = []
            for entry in entries:
                if len(entry) == 2:
                    converted.append((entry[0] ^ key, entry[1] ^ key))
                elif len(entry) == 3:
                    converted.append((
                        entry[0] ^ key,
                        entry[1] ^ key,
                        start_to_bytes(entry[2])))
                else:
                    raise ValueError(
                        "keyed RPA-2 index entry has invalid shape")
            index[name] = converted
        return index

    _ENGINE_RPA2_READER_OWNER = owner
    _ENGINE_RPA2_READER_ORIGINAL = original
    _ENGINE_RPA2_READER_WRAPPER = read_index
    owner.read_index = staticmethod(read_index)





_ALT_RPA_HEADER = _re.compile(r"^ALT-1\.0 ([0-9a-fA-F]{8}) ([0-9a-fA-F]{16})\r?\n$")
_ALT_RPA_KEY = 0xDABE8DF0


def _read_alt_rpa_index(loader, infile):
    pass
    import zlib
    infile.seek(0)
    header = infile.readline(80)
    if not isinstance(header, str):
        header = header.decode("latin-1")
    match = _ALT_RPA_HEADER.match(header)
    if match is None:
        return None
    key = int(match.group(1), 16) ^ _ALT_RPA_KEY
    infile.seek(int(match.group(2), 16))
    index = vars(loader)["loads"](zlib.decompress(infile.read()))
    if not isinstance(index, dict):
        raise ValueError("ALT-1.0 archive index is not a dictionary")
    start_to_bytes = vars(loader).get("start_to_bytes", lambda value: value)
    for name, entries in tuple(index.items()):
        converted = []
        for entry in entries:
            if len(entry) == 2:
                converted.append((entry[0] ^ key, entry[1] ^ key))
            elif len(entry) == 3:
                converted.append((entry[0] ^ key, entry[1] ^ key, start_to_bytes(entry[2])))
            else:
                raise ValueError("ALT-1.0 archive index entry has invalid shape")
        index[name] = converted
    return index


def _alt_rpa_handler(loader):
    pass
    class ALTArchiveHandler(object):
        @staticmethod
        def get_supported_extensions():
            return [".rpa"]

        @staticmethod
        def get_supported_headers():
            return [b"ALT-1.0 "]

        @staticmethod
        def read_index(infile):
            index = _read_alt_rpa_index(loader, infile)
            if index is None:
                raise ValueError("not an ALT-1.0 archive")
            return index

    return ALTArchiveHandler


def _alt_rpa_index_archives(loader, original):
    pass





    def index_archives(*args, **kwargs):
        config = loader.renpy.config
        if vars(loader).get("old_config_archives") == config.archives:
            return original(*args, **kwargs)
        configured = config.archives
        prefixes = list(configured)
        alternates = {}
        for prefix in prefixes:
            try:
                path = loader.transfn(prefix + ".rpa")
            except Exception:
                continue
            with open(path, "rb") as infile:
                index = _read_alt_rpa_index(loader, infile)
            if index is not None:
                alternates[prefix] = index
        if not alternates:
            return original(*args, **kwargs)
        config.archives = [prefix for prefix in prefixes if prefix not in alternates]
        try:
            result = original(*args, **kwargs)
        finally:
            config.archives = configured
        stock = dict(vars(loader)["archives"])
        loader.archives = [(prefix, alternates[prefix] if prefix in alternates else stock[prefix])
                           for prefix in prefixes
                           if prefix in alternates or prefix in stock]
        loader.old_config_archives = prefixes[:]
        loader.cleardirfiles()
        for _directory, name in loader.listdirfiles():
            loader.lower_map[name.lower()] = name
        return result

    return index_archives


def _install_alt_rpa_reader(renpy):
    global _ENGINE_ALT_RPA_OWNER
    global _ENGINE_ALT_RPA_WRAPPER

    loader = _sys.modules.get("renpy.loader")
    if loader is None:
        return
    if _ENGINE_ALT_RPA_OWNER is not None and _ENGINE_ALT_RPA_OWNER is not loader:
        raise RuntimeError("Python 2 ALT-1.0 reader crossed an engine boundary")
    handlers = vars(loader).get("archive_handlers")
    if _ENGINE_ALT_RPA_OWNER is None:
        if isinstance(handlers, list):
            wrapper = _alt_rpa_handler(loader)
        else:
            original = vars(loader).get("index_archives")
            if not callable(original):
                return
            wrapper = _alt_rpa_index_archives(loader, original)
        _ENGINE_ALT_RPA_OWNER = loader
        _ENGINE_ALT_RPA_WRAPPER = wrapper
    wrapper = _ENGINE_ALT_RPA_WRAPPER
    if isinstance(handlers, list):
        if wrapper not in handlers:
            handlers.append(wrapper)
    else:
        loader.index_archives = wrapper


def _install_legacy_live_composite(renpy):
    global _ENGINE_LIVE_COMPOSITE_OWNER
    global _ENGINE_LIVE_COMPOSITE_ORIGINAL
    global _ENGINE_LIVE_COMPOSITE_WRAPPER

    layout = _sys.modules.get("renpy.display.layout")
    if layout is None:
        return
    if _ENGINE_LIVE_COMPOSITE_OWNER is layout:
        layout.LiveComposite = _ENGINE_LIVE_COMPOSITE_WRAPPER
        for owner in (
                getattr(renpy, "defaultstore", None),
                getattr(renpy, "store", None),
                _sys.modules.get("renpy.defaultstore"),
                _sys.modules.get("renpy.store"),
                _sys.modules.get("store")):
            if (
                    owner is not None and
                    getattr(owner, "LiveComposite", None)
                    is _ENGINE_LIVE_COMPOSITE_ORIGINAL):
                owner.LiveComposite = _ENGINE_LIVE_COMPOSITE_WRAPPER
        return
    if _ENGINE_LIVE_COMPOSITE_OWNER is not None:
        raise RuntimeError("Python 2 LiveComposite crossed an engine boundary")
    original = getattr(layout, "LiveComposite", None)
    if not callable(original):
        return

    def LiveComposite(size, *args, **properties):
        positions = args[0::2]
        if len(args) % 2 == 0 and all(len(pos) == 2 for pos in positions):
            return original(size, *args, **properties)
        if len(args) % 2 != 0:
            raise Exception(
                "LiveComposite requires position/displayable pairs.")
        if any(len(pos) not in (2, 4) for pos in positions):
            raise ValueError(
                "LiveComposite positions require 2 or 4 components")
        properties.setdefault("style", "image_placement")
        width, height = size
        result = layout.Fixed(
            xmaximum=width,
            ymaximum=height,
            xminimum=width,
            yminimum=height,
            **properties)
        for position, widget in zip(positions, args[1::2]):
            if len(position) == 2:
                xpos, ypos = position
                xanchor = yanchor = 0
            else:
                xpos, ypos, xanchor, yanchor = position
            result.add(layout.Position(
                widget,
                xpos=xpos,
                xanchor=xanchor,
                ypos=ypos,
                yanchor=yanchor))
        return result

    _ENGINE_LIVE_COMPOSITE_OWNER = layout
    _ENGINE_LIVE_COMPOSITE_ORIGINAL = original
    _ENGINE_LIVE_COMPOSITE_WRAPPER = LiveComposite
    layout.LiveComposite = LiveComposite
    for owner in (
            getattr(renpy, "defaultstore", None),
            getattr(renpy, "store", None),
            _sys.modules.get("renpy.defaultstore"),
            _sys.modules.get("renpy.store"),
            _sys.modules.get("store")):
        if (
                owner is not None and
                getattr(owner, "LiveComposite", None) is original):
            owner.LiveComposite = LiveComposite


def _bind_legacy_atl_named_transform(renpy):
    pass











    global _ENGINE_ATL_NAMED_TRANSFORM_OWNER
    global _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_INIT
    global _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_CALL
    global _ENGINE_ATL_NAMED_TRANSFORM_INIT_WRAPPER
    global _ENGINE_ATL_NAMED_TRANSFORM_CALL_WRAPPER

    motion = _sys.modules.get("renpy.display.motion")
    if motion is None:
        motion = getattr(getattr(renpy, "display", None), "motion", None)
    transform = (
        None if motion is None
        else getattr(motion, "ATLTransform", None))
    if not isinstance(transform, type):
        return

    original_init = getattr(transform, "__init__", None)
    original_call = getattr(transform, "__call__", None)
    if not callable(original_init) or not callable(original_call):
        return
    code = getattr(
        original_init,
        "func_code",
        getattr(original_init, "__code__", None))
    if (code is not None and
            "varname" in code.co_varnames[:code.co_argcount]):
        return

    if _ENGINE_ATL_NAMED_TRANSFORM_OWNER is transform:
        transform.__init__ = _ENGINE_ATL_NAMED_TRANSFORM_INIT_WRAPPER
        transform.__call__ = _ENGINE_ATL_NAMED_TRANSFORM_CALL_WRAPPER
        if "varname" not in vars(transform):
            transform.varname = None
        return
    if _ENGINE_ATL_NAMED_TRANSFORM_OWNER is not None:
        raise RuntimeError(
            "Python 2 named ATL transform crossed an engine boundary")

    positional_count = (
        None if code is None
        else max(0, code.co_argcount - 1))

    def initialize(instance, *args, **kwargs):
        has_keyword = "varname" in kwargs
        varname = kwargs.pop("varname", None)
        if (positional_count is not None and
                len(args) == positional_count + 1):
            if has_keyword:
                raise TypeError(
                    "ATLTransform varname was provided more than once")
            varname = args[-1]
            args = args[:-1]
        original_init(instance, *args, **kwargs)
        instance.varname = varname

    def parameterize(instance, *args, **kwargs):
        result = original_call(instance, *args, **kwargs)
        if result is not None:
            result.varname = getattr(instance, "varname", None)
        return result

    _ENGINE_ATL_NAMED_TRANSFORM_OWNER = transform
    _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_INIT = original_init
    _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_CALL = original_call
    _ENGINE_ATL_NAMED_TRANSFORM_INIT_WRAPPER = initialize
    _ENGINE_ATL_NAMED_TRANSFORM_CALL_WRAPPER = parameterize
    transform.varname = None
    transform.__init__ = initialize
    transform.__call__ = parameterize


def _project_exact_release_identity(renpy, exact_release):
    if not isinstance(exact_release, basestring):
        raise RuntimeError("exact Ren'Py release identity is unavailable")
    pieces = exact_release.split(".")
    if len(pieces) < 4 or any(not piece.isdigit() for piece in pieces[:4]):
        return
    selected = tuple(int(piece) for piece in pieces[:4])
    current = getattr(renpy, "version_tuple", None)
    if not isinstance(current, tuple) or len(current) < 4:
        return
    if tuple(current[:3]) != selected[:3]:
        raise RuntimeError(
            "exact Ren'Py release disagrees with its engine tree")
    if (current[3] != selected[3] and
            (current[3] != 0 or selected[3] == 0)):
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
            _sys.modules.get("store")):
        if owner is not None and all(
                owner is not item for item in owners):
            owners.append(owner)

    for owner in owners:
        namespace = vars(owner)
        owner_tuple = namespace.get("version_tuple")
        if (owner is renpy or owner_tuple is current or
                (isinstance(owner_tuple, tuple) and
                 len(owner_tuple) >= 4 and
                 tuple(owner_tuple[:3]) == selected[:3])):
            namespace["version_tuple"] = projected_tuple
        if isinstance(namespace.get("version_only"), basestring):
            namespace["version_only"] = exact_release
        version = namespace.get("version")
        if isinstance(version, basestring):
            namespace["version"] = _re.sub(
                r"\d+\.\d+\.\d+(?:\.\d+)?",
                exact_release,
                version,
                count=1)


def _screenshot_within_framebuffer(renpy, capture):
    pass












    renderer = getattr(getattr(renpy, "display", None), "draw", None)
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
    global _SESSION_SCREENSHOT_OWNER
    global _SESSION_SCREENSHOT_ORIGINAL
    global _SESSION_SCREENSHOT_WRAPPER

    if _SESSION_SCREENSHOT_OWNER is not None:
        raise RuntimeError("pre-frame screenshot guard is already active")
    owner = getattr(
        getattr(getattr(renpy, "display", None), "core", None),
        "Interface",
        None)
    original = vars(owner).get("take_screenshot") if owner is not None else None
    if not callable(original):
        return

    def take_screenshot(interface, *args, **kwargs):
        namespace = vars(interface)
        if "surftree" not in namespace or namespace["surftree"] is None:
            return None
        return _screenshot_within_framebuffer(
            renpy, lambda: original(interface, *args, **kwargs))

    originals = {"take_screenshot": original}
    wrappers = {"take_screenshot": take_screenshot}
    
    background = vars(owner).get("check_background_screenshot")
    if callable(background):
        def check_background_screenshot(interface, *args, **kwargs):
            return _screenshot_within_framebuffer(
                renpy, lambda: background(interface, *args, **kwargs))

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


def _install_display_thread_ownership_guard(renpy):
    pass











    global _SESSION_DISPLAY_THREAD_OWNER
    global _SESSION_DISPLAY_THREAD_ORIGINALS
    global _SESSION_DISPLAY_THREAD_WRAPPERS

    if _SESSION_DISPLAY_THREAD_OWNER is not None:
        raise RuntimeError("display thread ownership guard is already active")
    if _SESSION_OWNER_THREAD_ID is None:
        raise RuntimeError("Python 2 session owner thread is unavailable")
    owner = getattr(
        getattr(getattr(renpy, "display", None), "core", None),
        "Interface",
        None)
    if owner is None:
        raise RuntimeError("Ren'Py Interface is unavailable")

    originals = {}
    wrappers = {}
    for name in ("start", "set_mode"):
        namespace = vars(owner)
        had_local_definition = name in namespace
        original_local = namespace.get(name)
        original = getattr(owner, name, None)
        if not callable(original):
            continue

        
        
        
        def make_wrapper(upstream):
            def wrapper(interface, *args, **kwargs):
                if (_threading.current_thread().ident !=
                        _SESSION_OWNER_THREAD_ID):
                    raise RuntimeError(
                        "Ren'Py display transition requires the session "
                        "owner thread")
                return upstream(interface, *args, **kwargs)
            return wrapper

        wrapper = make_wrapper(original)
        setattr(owner, name, wrapper)
        originals[name] = (
            had_local_definition,
            original_local,
        )
        wrappers[name] = wrapper

    if not wrappers:
        raise RuntimeError("Ren'Py display transition interface is unavailable")

    _SESSION_DISPLAY_THREAD_OWNER = owner
    _SESSION_DISPLAY_THREAD_ORIGINALS = originals
    _SESSION_DISPLAY_THREAD_WRAPPERS = wrappers


def _restore_display_thread_ownership_guard():
    global _SESSION_DISPLAY_THREAD_OWNER
    global _SESSION_DISPLAY_THREAD_ORIGINALS
    global _SESSION_DISPLAY_THREAD_WRAPPERS

    owner = _SESSION_DISPLAY_THREAD_OWNER
    originals = _SESSION_DISPLAY_THREAD_ORIGINALS
    wrappers = _SESSION_DISPLAY_THREAD_WRAPPERS
    if owner is not None:
        if not isinstance(originals, dict) or not isinstance(wrappers, dict):
            raise RuntimeError("display thread ownership guard is incomplete")
        for name, wrapper in wrappers.items():
            if vars(owner).get(name) is not wrapper:
                
                
                continue
            had_local_definition, original_local = originals[name]
            if had_local_definition:
                setattr(owner, name, original_local)
            else:
                delattr(owner, name)
    _SESSION_DISPLAY_THREAD_OWNER = None
    _SESSION_DISPLAY_THREAD_ORIGINALS = None
    _SESSION_DISPLAY_THREAD_WRAPPERS = None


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


def _install_legacy_periodic_callback(config, periodic):
    pass




    global _SESSION_PERIODIC_CALLBACK_BINDING
    binding = _SESSION_PERIODIC_CALLBACK_BINDING
    if (binding is not None and binding[0] is config
            and vars(config).get("periodic_callback") is binding[2]):
        return
    _restore_legacy_periodic_callback()
    original = vars(config).get("periodic_callback")
    if original is not None and not callable(original):
        raise RuntimeError("Ren'Py periodic callback is not callable")

    def composed():
        periodic()
        if original is not None:
            return original()

    config.periodic_callback = composed
    _SESSION_PERIODIC_CALLBACK_BINDING = (config, original, composed)


def _restore_legacy_periodic_callback():
    global _SESSION_PERIODIC_CALLBACK_BINDING
    binding = _SESSION_PERIODIC_CALLBACK_BINDING
    if binding is not None:
        owner, original, wrapper = binding
        if vars(owner).get("periodic_callback") is wrapper:
            owner.periodic_callback = original
    _SESSION_PERIODIC_CALLBACK_BINDING = None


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


def _install_callbacks(renpy):
    _install_renderer_info_startup(renpy)
    globals().get("_zs_game_patches_install", lambda *args: None)(
        renpy, _SESSION_CONFIGURATION_FLAGS, _SESSION_EXACT_RELEASE)
    import _zs_renpy_native_control as native
    import _zs_renpy_platform as native_platform
    startup_publisher = _take_startup_publisher(native)
    _take_runtime_exception_publisher(native)
    _take_frame_viewport_publisher(native)
    _take_native_media_cleanup(native)
    _install_missing_font_fallback(renpy)
    _project_exact_release_identity(renpy, _SESSION_EXACT_RELEASE)
    _bind_embedded_media_channel_fallback(renpy)
    _install_legacy_audio_lifecycle_guard(renpy)
    _install_audio_channel_reserve(renpy)
    _discard_incomplete_compiled_scripts(renpy)
    _install_atomic_compiled_script_writer(renpy)
    _install_alternate_rpyc_reader(renpy)
    _install_keyed_rpa2_reader(renpy)
    _install_alt_rpa_reader(renpy)
    _project_desktop_script_platform(renpy)
    _install_ios_steam_guard(renpy)
    _install_legacy_live_composite(renpy)
    _bind_legacy_atl_named_transform(renpy)
    _install_display_thread_ownership_guard(renpy)
    _install_preframe_screenshot_guard(renpy)
    _install_host_quit_event(renpy, native)
    _install_icloud_persistent_merge(renpy)
    if not (_SESSION_CONFIGURATION_FLAGS & _CONFIGURATION_SAFE_MODE):
        _bind_unread_skip_gate(renpy, native._notify_skip_blocked_by_unread,
                              lambda: _drain_control(renpy, native))
        globals().get("_zs_load_optional_integrations", lambda: None)()
        globals().get("_zs_progress_install", lambda engine, native: None)(renpy, native)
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
    renpy.config.exception_handler = _host_exception_handler

    def interaction():
        global _SESSION_FIRST_INTERACTION
        try:
            _zs_record_interaction(renpy)
        except Exception:
            pass
        
        
        
        namespace = vars(renpy.config)
        if "periodic_callbacks" not in namespace and "periodic_callback" in namespace:
            _install_legacy_periodic_callback(renpy.config, periodic)
        globals().get("_zs_progress_poll", lambda **kw: None)(interaction=True)
        globals().get("_zs_translation_poll", lambda: None)()
        globals().get("_zs_mouse_mode_poll", lambda **kw: None)(interaction=True)
        _drain_control(renpy, native)
        _publish_state(renpy, native)
        if not _SESSION_FIRST_INTERACTION:
            
            try:
                _bind_host_screenshot_key(renpy)
            except Exception:
                pass
            
            
            _enter_startup_stage(_STARTUP_STAGE_FIRST_INTERACTION)
            _SESSION_FIRST_INTERACTION = True

    def periodic():
        globals().get("_zs_progress_poll", lambda: None)()
        globals().get("_zs_translation_poll", lambda: None)()
        globals().get("_zs_mouse_mode_poll", lambda: None)()
        _drain_control(renpy, native)
        _publish_state(renpy, native)
        
        
        globals().get("_zs_variables_poll", lambda: None)()

    _install_first_draw_probe(renpy, native, startup_publisher)
    
    _install_script_load_failure_reasons(renpy)
    _install_archived_script_shadowing(renpy)
    _install_session_runtime_compat(renpy)
    _install_fault_snapshot_reports(renpy)
    _install_parse_error_reports(renpy)
    _install_foreign_save_reasons(renpy)
    _install_archive_index_failure_reasons(renpy)
    _install_unknown_config_reasons(renpy)
    _install_startup_stage_probe(renpy)
    config_namespace = vars(renpy.config)
    interaction_callbacks = config_namespace.get("interact_callbacks")
    if not isinstance(interaction_callbacks, list):
        raise RuntimeError(
            "Ren'Py interaction callback registry is not a list")
    interaction_callbacks.append(interaction)
    start_interact_callbacks = config_namespace.get("start_interact_callbacks")
    if isinstance(start_interact_callbacks, list):
        def _zs_start_interact():
            try:
                _zs_record_interaction(renpy)
            except Exception:
                pass
        start_interact_callbacks.append(_zs_start_interact)
    if "periodic_callbacks" in config_namespace:
        periodic_callbacks = config_namespace["periodic_callbacks"]
        if not isinstance(periodic_callbacks, list):
            raise RuntimeError(
                "Ren'Py periodic callback registry is not a list")
        periodic_callbacks.append(periodic)
    elif "periodic_callback" in config_namespace:
        _install_legacy_periodic_callback(renpy.config, periodic)
    try:
        import webbrowser

        def _host_open_url(url, new=0, autoraise=True):
            del new, autoraise
            if isinstance(url, str):
                try:
                    url = url.decode("utf-8")
                except Exception:
                    return False
            if not isinstance(url, unicode):
                return False
            return bool(native_platform.open_url(url))

        webbrowser.open = _host_open_url
        webbrowser.open_new = _host_open_url
        webbrowser.open_new_tab = _host_open_url
    except Exception:
        pass
    try:
        renpy.display.tts.platform_tts = native_platform.AppleTTS()
    except Exception:
        pass
    _bind_host_multi_persistent_override(renpy)


def _restore_process_codecs():
    
    
    
    
    
    _sys.modules["codecs"] = _codecs
    _sys.modules["encodings"] = _encodings
    _sys.modules["encodings.utf_8"] = _encodings_utf_8
    _encodings.utf_8 = _encodings_utf_8
    _encodings_utf_8.codecs = _codecs
    _codecs.utf_8_encode = _BASE_UTF8_ENCODE
    _codecs.utf_8_decode = _BASE_UTF8_DECODE
    if (not callable(_encodings_utf_8.decode) or
            not callable(_codecs.utf_8_decode)):
        raise RuntimeError("trusted Python 2 UTF-8 codec is unavailable")


def _engine_module_name(name):
    return (
        name == "renpy" or name.startswith("renpy.") or
        name == "pygame" or name.startswith("pygame.") or
        name == "pygame_sdl2" or name.startswith("pygame_sdl2.") or
        name == "pysdlsound" or name.startswith("pysdlsound.") or
        _is_rollback_store_module_name(name) or
        name in _SELECTED_ROOT_NATIVE_MODULES)


def _is_rollback_store_module_name(name):
    return (
        name == "store" or
        name.startswith("store.") or
        name == "renpy.store")


def _is_rollback_store_namespace(namespace):
    pass







    return (
        isinstance(namespace, dict) and
        callable(getattr(namespace, "begin", None)) and
        callable(getattr(namespace, "get_changes", None)))


def _is_session_stub_module(module):
    try:
        name = vars(module).get("__name__")
    except TypeError:
        return False
    return name in _SESSION_STUB_MODULE_NAMES


def _is_host_session_entry_module(name):
    if name == "__main__":
        return True
    prefix = "_zscripter_game_"
    if not name.startswith(prefix):
        return False
    generation = name[len(prefix):]
    return bool(generation) and generation.isdigit()


def _is_process_native_module(name, module):
    if module is None:
        return False
    try:
        if _imp.is_builtin(name):
            return True
    except Exception:
        pass
    try:
        origin = vars(module).get("__file__")
    except TypeError:
        return False
    if (_NATIVE_EXTENSION_ROOT is None or
            not isinstance(origin, basestring) or
            not origin.endswith(".so")):
        return False
    native_root = _os.path.abspath(_os.path.join(
        _NATIVE_EXTENSION_ROOT,
        "lib",
        "python2.7"))
    origin = _os.path.abspath(origin)
    return origin == native_root or origin.startswith(native_root + _os.sep)


def _is_exact_engine_native_module(name, module):
    pass
    return _engine_module_name(name) and _is_process_native_module(name, module)


def _capture_parent_bindings(modules):
    bindings = {}
    for name, module in modules.items():
        parent_name, separator, child_name = name.rpartition(".")
        if not separator:
            continue
        parent = _sys.modules.get(parent_name)
        try:
            parent_value = (
                None if parent is None else vars(parent).get(child_name))
        except TypeError:
            parent_value = None
        if parent_value is module:
            bindings[parent_name, child_name] = module
    return bindings


def _adopt_canonical_modules(modules):
    for name, module in modules.items():
        existing = _ENGINE_CANONICAL_MODULES.get(name)
        if existing is not None and existing is not module:
            raise RuntimeError(
                "canonical Python 2 engine module changed: " + name)
        _ENGINE_CANONICAL_MODULES[name] = module
    bindings = _capture_parent_bindings(modules)
    for key, module in bindings.items():
        existing = _ENGINE_PARENT_BINDINGS.get(key)
        if existing is not None and existing is not module:
            raise RuntimeError(
                "canonical Python 2 parent binding changed: %s.%s" % key)
        _ENGINE_PARENT_BINDINGS[key] = module
        parent = _sys.modules.get(key[0])
        if parent is not None:
            existing_parent = _ENGINE_PARENT_MODULES.get(key[0])
            if existing_parent is not None and existing_parent is not parent:
                raise RuntimeError(
                    "canonical Python 2 parent module changed: " + key[0])
            _ENGINE_PARENT_MODULES[key[0]] = parent


def _adopt_reset_store_modules(renpy):
    pass








    exports = getattr(renpy, "exports", None)
    root_store = _sys.modules.get("store")
    if (
            root_store is None or
            _sys.modules.get("renpy.store") is not root_store or
            getattr(renpy, "store", None) is not root_store or
            exports is None or
            getattr(exports, "store", None) is not root_store):
        raise RuntimeError(
            "Python 2 Ren'Py rollback-store aliases diverged")
    namespace = getattr(root_store, "__dict__", None)
    if not _is_rollback_store_namespace(namespace):
        raise RuntimeError(
            "Python 2 Ren'Py rollback-store root has an invalid shape")

    for name in tuple(_ENGINE_CANONICAL_MODULES):
        if _is_rollback_store_module_name(name):
            _ENGINE_CANONICAL_MODULES.pop(name, None)
    for name in tuple(_ENGINE_PARENT_MODULES):
        if _is_rollback_store_module_name(name):
            _ENGINE_PARENT_MODULES.pop(name, None)
    for key in tuple(_ENGINE_PARENT_BINDINGS):
        qualified_name = key[0] + "." + key[1]
        if _is_rollback_store_module_name(qualified_name):
            _ENGINE_PARENT_BINDINGS.pop(key, None)

    stores = {}
    for name, module in tuple(_sys.modules.items()):
        if not _is_rollback_store_module_name(name):
            continue
        module_namespace = getattr(module, "__dict__", None)
        if (
                module is None or
                not _is_rollback_store_namespace(module_namespace)):
            raise RuntimeError(
                "Python 2 Ren'Py rollback-store module has an invalid "
                "shape: " + name)
        stores[name] = module
    _adopt_canonical_modules(stores)

    
    
    exports.store = root_store


def _run_initial_import_without_session_reporter(renpy, pristine_import_all):
    pass








    error_owner = getattr(renpy, "error", None)
    reporter = getattr(error_owner, "report_exception", None)
    reporter_globals = getattr(reporter, "func_globals", None)
    if reporter_globals is None:
        reporter_globals = getattr(reporter, "__globals__", None)
    reporter_module = getattr(reporter, "__module__", None)
    if (
            not _is_host_session_entry_module(reporter_module or "") and
            isinstance(reporter_globals, dict)):
        reporter_module = reporter_globals.get("__name__", "")
    owns_reporter = _is_host_session_entry_module(reporter_module or "")
    original = None
    if owns_reporter:
        if not isinstance(reporter_globals, dict):
            raise RuntimeError(
                "Python 2 session exception reporter has no global namespace")
        original = reporter_globals.get("_original_report_exception")
        if not callable(original):
            raise RuntimeError(
                "Python 2 session exception reporter lost its exact original")

    if owns_reporter:
        error_owner.report_exception = original
    try:
        return pristine_import_all()
    finally:
        if owns_reporter:
            error_owner.report_exception = reporter


def _run_py27_engine_import_with_backup(renpy, pristine_import_all):
    pass
    global _ENGINE_BACKUP_CAPTURE_UNAVAILABLE
    if not callable(pristine_import_all):
        raise RuntimeError(
            "Python 2 pristine import lifecycle is unavailable")

    backup = getattr(renpy, "backup", None)
    if backup is not None and callable(getattr(backup, "restore", None)):
        return _run_initial_import_without_session_reporter(
            renpy, pristine_import_all)

    backup_type = getattr(renpy, "Backup", None)
    if not callable(backup_type):
        
        
        
        return _run_initial_import_without_session_reporter(
            renpy, pristine_import_all)
    renpy_namespace = vars(renpy)
    if "mobile" not in renpy_namespace:
        
        
        return _run_initial_import_without_session_reporter(
            renpy, pristine_import_all)
    post_import = getattr(renpy, "post_import", None)
    if not callable(post_import):
        raise RuntimeError("Python 2 post-import lifecycle is unavailable")
    exports = getattr(renpy, "exports", None)

    def post_import_with_reusable_backup():
        global _ENGINE_BACKUP_CAPTURE_UNAVAILABLE
        current_mobile = renpy_namespace["mobile"]
        capture_failed = False
        captured = None
        try:
            renpy.mobile = False
            try:
                captured = backup_type()
            except Exception:
                
                
                
                
                
                _ENGINE_BACKUP_CAPTURE_UNAVAILABLE = True
                capture_failed = True
        finally:
            renpy.mobile = current_mobile
        if capture_failed:
            return post_import()
        if (captured is None or
                not callable(getattr(captured, "restore", None))):
            raise RuntimeError(
                "Python 2 reusable backup has an invalid shape")
        renpy.backup = captured
        return post_import()

    renpy.post_import = post_import_with_reusable_backup
    try:
        return _run_initial_import_without_session_reporter(
            renpy, pristine_import_all)
    finally:
        renpy.post_import = post_import
        if (exports is not None and
                getattr(exports, "post_import", None) is
                post_import_with_reusable_backup):
            exports.post_import = post_import


def _ensure_reusable_engine_backup(renpy):
    pass
    if (
            _ENGINE_BACKUP_CAPTURE_UNAVAILABLE and
            callable(getattr(renpy, "import_all", None)) and
            callable(getattr(renpy, "reload_all", None))):
        
        
        
        
        return _ENGINE_RESET_GRAPH_RETIREMENT
    backup = getattr(renpy, "backup", None)
    if backup is not None and callable(getattr(backup, "restore", None)):
        return _ENGINE_RESET_BACKUP
    if callable(getattr(renpy, "Backup", None)):
        raise RuntimeError("Python 2 reusable backup has an invalid shape")
    if (callable(getattr(renpy, "import_all", None)) and
            callable(getattr(renpy, "reload_all", None))):
        return _ENGINE_RESET_DESTRUCTIVE_IMPORT
    raise RuntimeError("Python 2 engine has no reusable reset capability")


def _project_embedded_media_capabilities(renpy):
    pass
    config = getattr(renpy, "config", None)
    if config is None:
        return
    config_namespace = vars(config)
    if "audio_periodic_thread" in config_namespace:
        if not isinstance(config_namespace["audio_periodic_thread"], bool):
            raise RuntimeError(
                "Python 2 audio periodic policy has an invalid shape")
        
        
        
        
        
        
        
        config.audio_periodic_thread = False
    if not config_namespace.get("hw_video", False):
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
    global _ENGINE_MEDIA_CHANNEL_OWNER
    global _ENGINE_MEDIA_CHANNEL_ORIGINAL
    global _ENGINE_MEDIA_CHANNEL_WRAPPER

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

    if _ENGINE_MEDIA_CHANNEL_OWNER is audio:
        if not callable(_ENGINE_MEDIA_CHANNEL_WRAPPER):
            raise RuntimeError(
                "Python 2 Ren'Py media channel fallback is unavailable")
        bind_engine_aliases(
            _ENGINE_MEDIA_CHANNEL_ORIGINAL,
            _ENGINE_MEDIA_CHANNEL_WRAPPER)
        return
    if _ENGINE_MEDIA_CHANNEL_OWNER is not None:
        raise RuntimeError(
            "Python 2 Ren'Py media channel fallback crossed an exact "
            "engine boundary")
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

    _ENGINE_MEDIA_CHANNEL_OWNER = audio
    _ENGINE_MEDIA_CHANNEL_ORIGINAL = original
    _ENGINE_MEDIA_CHANNEL_WRAPPER = register_channel
    bind_engine_aliases(original, register_channel)


def _rejects_ios_multi_persistent(function):
    pass
    code = getattr(function, "func_code", None)
    if code is None:
        return False
    return any(
        isinstance(value, basestring) and
        "MultiPersistent is not supported on iOS" in value
        for value in code.co_consts
    )


def _host_multi_persistent(*args, **kwargs):
    pass
    original = _ENGINE_MULTIPERSISTENT_ORIGINAL
    renpy = _sys.modules.get("renpy")
    if not callable(original) or renpy is None:
        raise RuntimeError(
            "Python 2 Ren'Py MultiPersistent host capability is unavailable")

    with _ENGINE_MULTIPERSISTENT_LOCK:
        namespace = vars(renpy)
        if "ios" not in namespace:
            raise RuntimeError(
                "Python 2 Ren'Py iOS platform identity is unavailable")
        prior_ios = namespace["ios"]
        environment_name = "RENPY_MULTIPERSISTENT"
        missing = object()
        prior_root = _os.environ.get(environment_name, missing)
        existing_root = prior_root if isinstance(prior_root, basestring) and prior_root else ""
        persistent_root = existing_root or _os.path.expanduser(
            "~/Library/Application Support/ZScripter/RenPyMultiPersistent")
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
    global _ENGINE_MULTIPERSISTENT_ORIGINAL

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
            _sys.modules.get("store")):
        if (owner is not None and
                all(owner is not item for item in owners)):
            owners.append(owner)
    
    
    
    for name, owner in sorted(_sys.modules.items()):
        if not (
                name == "renpy" or name.startswith("renpy.") or
                name == "store" or name.startswith("store.")):
            continue
        if (owner is not None and
                all(owner is not item for item in owners)):
            owners.append(owner)

    if _ENGINE_MULTIPERSISTENT_ORIGINAL is None:
        candidates = []
        for owner in owners:
            try:
                candidate = vars(owner).get("MultiPersistent")
            except TypeError:
                continue
            if (callable(candidate) and
                    candidate is not _host_multi_persistent and
                    all(candidate is not item for item in candidates)):
                candidates.append(candidate)
        rejecting = [
            candidate for candidate in candidates
            if _rejects_ios_multi_persistent(candidate)
        ]
        if not rejecting:
            return
        if len(rejecting) != 1:
            raise RuntimeError(
                "Python 2 Ren'Py publishes conflicting iOS "
                "MultiPersistent implementations")
        _ENGINE_MULTIPERSISTENT_ORIGINAL = rejecting[0]

    original = _ENGINE_MULTIPERSISTENT_ORIGINAL
    bound = False
    for owner in owners:
        try:
            namespace = vars(owner)
        except TypeError:
            continue
        for name, value in tuple(namespace.items()):
            if (value is original or
                    (name == "MultiPersistent" and
                     value is _host_multi_persistent)):
                namespace[name] = _host_multi_persistent
                bound = True
    if not bound:
        raise RuntimeError(
            "Python 2 Ren'Py MultiPersistent aliases are unavailable")


def _capture_engine_baseline(renpy, preimport_modules, import_all):
    global _ENGINE_IMPORT_ALL
    global _ENGINE_RELOAD_ALL
    global _ENGINE_BUILTINS
    global _ENGINE_BACKUP
    global _ENGINE_FREE_MEMORY
    global _ENGINE_SESSION
    global _ENGINE_SESSION_VALUES
    global _ENGINE_RESET_MODE

    _bind_exact_pygame_sprite()

    modules = {}
    for name, module in tuple(_sys.modules.items()):
        if (module is None or
                _is_session_stub_module(module) or
                _is_host_session_entry_module(name)):
            continue
        if (_engine_module_name(name) or
                _is_process_native_module(name, module) or
                name not in preimport_modules):
            modules[name] = module
    if modules.get("renpy") is not renpy:
        raise RuntimeError("canonical Python 2 Ren'Py module was not imported")
    reload_all = getattr(renpy, "reload_all", None)
    if not callable(import_all) or not callable(reload_all):
        raise RuntimeError("Python 2 Ren'Py lifecycle hooks are unavailable")
    reset_mode = _ensure_reusable_engine_backup(renpy)
    backup = getattr(renpy, "backup", None)
    if reset_mode == _ENGINE_RESET_BACKUP:
        if backup is None or not callable(getattr(backup, "restore", None)):
            raise RuntimeError("Python 2 reset baseline has an invalid shape")
    else:
        backup = None
    exports = getattr(renpy, "exports", None)
    free_memory = getattr(exports, "free_memory", None)
    if not callable(free_memory):
        raise RuntimeError("Python 2 free-memory callable is unavailable")
    renpy_namespace = vars(renpy)
    session = renpy_namespace.get("session")
    if session is not None and not isinstance(session, dict):
        raise RuntimeError("Python 2 process session has an invalid shape")
    _adopt_canonical_modules(modules)
    _capture_substrate_native_code_bindings(modules)
    _capture_process_stdlib_modules(_sys.modules)
    _adopt_reset_store_modules(renpy)
    _capture_exact_engine_builtin_types()
    _ENGINE_IMPORT_ALL = import_all
    _ENGINE_RELOAD_ALL = reload_all
    _ENGINE_BUILTINS = dict(vars(_builtin))
    _ENGINE_BACKUP = backup
    _ENGINE_FREE_MEMORY = free_memory
    _ENGINE_SESSION = session
    _ENGINE_SESSION_VALUES = (
        {} if session is None
        else dict(session)
    )
    _ENGINE_RESET_MODE = reset_mode
    _capture_pygame_baseline()


def _canonical_pygame():
    pass
    sdl2 = _sys.modules.get("pygame_sdl2")
    classic = _sys.modules.get("pygame")
    pygame = sdl2 if sdl2 is not None else classic
    if pygame is None:
        raise RuntimeError("Python 2 pygame facade is unavailable")
    if sdl2 is not None and classic is not None and classic is not sdl2:
        raise RuntimeError("Python 2 pygame aliases changed identity")
    return pygame


def _pygame_facade_names(pygame):
    names = tuple(
        name for name in ("pygame_sdl2", "pygame")
        if _sys.modules.get(name) is pygame)
    if not names:
        raise RuntimeError("Python 2 pygame facade has no import binding")
    return names


def _bind_exact_pygame_sprite():
    pass
    pygame = _canonical_pygame()
    facade_names = _pygame_facade_names(pygame)
    sprite = getattr(pygame, "sprite", None)
    if sprite is None:
        canonical_name = (
            "pygame_sdl2"
            if "pygame_sdl2" in facade_names
            else "pygame")
        sprite = __import__(canonical_name + ".sprite", fromlist=["Sprite"])
    if not isinstance(getattr(sprite, "Sprite", None), type):
        raise RuntimeError(
            "selected Python 2 pygame sprite module has an invalid shape")

    for name in facade_names:
        facade = _sys.modules.get(name)
        if facade is not pygame:
            raise RuntimeError(
                "Python 2 pygame facade changed identity: " + name)
        alias_name = name + ".sprite"
        alias = _sys.modules.get(alias_name)
        if alias is not None and alias is not sprite:
            raise RuntimeError(
                "Python 2 pygame sprite alias changed identity: " +
                alias_name)
        _sys.modules[alias_name] = sprite
    pygame.sprite = sprite
    return sprite


def _capture_pygame_baseline():
    pass
    global _ENGINE_PYGAME_BASELINE
    global _ENGINE_PYGAME_DORMANT

    pygame = _canonical_pygame()
    facade_names = _pygame_facade_names(pygame)
    sprite = _bind_exact_pygame_sprite()
    event = getattr(pygame, "event", None)
    display = getattr(pygame, "display", None)
    init_functions = getattr(pygame, "init_functions", None)
    quit_functions = getattr(pygame, "quit_functions", None)
    init = getattr(pygame, "init", None)
    quit_pygame = getattr(pygame, "quit", None)
    event_clear = getattr(event, "clear", None)
    display_get_init = getattr(display, "get_init", None)
    callback_lists = (
        isinstance(init_functions, list)
        and isinstance(quit_functions, list))
    if (event is None or display is None or
            ((init_functions is not None or quit_functions is not None)
             and not callback_lists) or
            not callable(init) or
            not callable(quit_pygame) or
            not callable(event_clear) or
            not callable(display_get_init)):
        raise RuntimeError(
            "Python 2 pygame lifecycle surface has an invalid shape")
    
    
    
    
    _ENGINE_PYGAME_BASELINE = {
        "pygame": pygame,
        "facade_names": facade_names,
        "event": event,
        "event_clear": event_clear,
        "display": display,
        "init": init,
        "quit": quit_pygame,
        "display_get_init": display_get_init,
        "init_functions": init_functions,
        "init_function_values": (
            tuple(init_functions) if callback_lists else None),
        "quit_functions": quit_functions,
        "quit_function_values": (
            tuple(quit_functions) if callback_lists else None),
        "callback_lists": callback_lists,
        "sprite": sprite,
        "sprite_names": frozenset(vars(sprite)),
        "sprite_values": dict(vars(sprite)),
    }
    _ENGINE_PYGAME_DORMANT = False


def _restore_pygame_lifecycle_baseline():
    baseline = _ENGINE_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        raise RuntimeError("Python 2 pygame lifecycle baseline is unavailable")
    pygame = baseline["pygame"]
    if _canonical_pygame() is not pygame:
        raise RuntimeError("Python 2 pygame facade changed identity")
    sprite = baseline["sprite"]
    for name in baseline["facade_names"]:
        _sys.modules[name] = pygame
        _sys.modules[name + ".event"] = baseline["event"]
        _sys.modules[name + ".sprite"] = sprite
    pygame.event = baseline["event"]
    baseline["event"].clear = baseline["event_clear"]
    pygame.sprite = sprite
    sprite_namespace = vars(sprite)
    for name in tuple(sprite_namespace):
        if name not in baseline["sprite_names"]:
            del sprite_namespace[name]
    sprite_namespace.update(baseline["sprite_values"])
    pygame.display = baseline["display"]
    pygame.init = baseline["init"]
    pygame.quit = baseline["quit"]
    if baseline["callback_lists"]:
        for name, values_name in (
                ("init_functions", "init_function_values"),
                ("quit_functions", "quit_function_values")):
            target = baseline[name]
            current = getattr(pygame, name, None)
            if current is not target:
                if isinstance(current, list):
                    del current[:]
                setattr(pygame, name, target)
            target[:] = baseline[values_name]


def _run_game_pygame_quit_callbacks():
    pass
    baseline = _ENGINE_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        raise RuntimeError("Python 2 pygame lifecycle baseline is unavailable")
    if not baseline["callback_lists"]:
        
        
        return
    callbacks = getattr(baseline["pygame"], "quit_functions", None)
    engine_callbacks = baseline["quit_function_values"]
    if (not isinstance(callbacks, list) or
            len(callbacks) < len(engine_callbacks) or
            any(callbacks[index] is not expected
                for index, expected in enumerate(engine_callbacks))):
        raise RuntimeError("Python 2 pygame engine quit callbacks changed")
    for callback in tuple(callbacks[len(engine_callbacks):]):
        try:
            callback()
        except Exception:
            
            pass


def _shutdown_pygame_for_dormancy():
    pass
    global _ENGINE_PYGAME_DORMANT

    baseline = _ENGINE_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        raise RuntimeError("Python 2 pygame lifecycle baseline is unavailable")
    _restore_pygame_lifecycle_baseline()
    if _ENGINE_PYGAME_DORMANT:
        if baseline["display_get_init"]():
            raise RuntimeError(
                "Python 2 dormant pygame display became initialized")
        return
    
    
    
    
    
    
    
    
    if baseline["display_get_init"]():
        baseline["event_clear"]()
    baseline["quit"]()
    _restore_pygame_lifecycle_baseline()
    if baseline["display_get_init"]():
        raise RuntimeError(
            "Python 2 pygame display remained initialized after quit")
    _ENGINE_PYGAME_DORMANT = True


def _reactivate_pygame_for_session():
    pass







    global _ENGINE_PYGAME_DORMANT

    if not _ENGINE_PYGAME_DORMANT:
        return
    baseline = _ENGINE_PYGAME_BASELINE
    if not isinstance(baseline, dict):
        raise RuntimeError("Python 2 pygame lifecycle baseline is unavailable")
    _restore_pygame_lifecycle_baseline()
    _ENGINE_PYGAME_DORMANT = False


def _adopt_process_native_modules():
    modules = {}
    for name, module in tuple(_sys.modules.items()):
        if (not _is_host_session_entry_module(name) and
                not _is_session_stub_module(module) and
                _is_process_native_module(name, module)):
            modules[name] = module
    _adopt_canonical_modules(modules)


def _adopt_substrate_native_modules():
    pass
    modules = {}
    for name, module in tuple(_sys.modules.items()):
        if (
                not _is_host_session_entry_module(name) and
                not _is_session_stub_module(module) and
                _is_process_native_module(name, module) and
                not _is_exact_engine_native_module(name, module)):
            modules[name] = module
    _adopt_canonical_modules(modules)


def _validate_engine_baseline():
    if not _ENGINE_CANONICAL_MODULES:
        return
    for name, module in tuple(_ENGINE_CANONICAL_MODULES.items()):
        if _sys.modules.get(name) is not module:
            raise RuntimeError(
                "canonical Python 2 engine module identity changed: " + name)
    for name, parent in tuple(_ENGINE_PARENT_MODULES.items()):
        if _sys.modules.get(name) is not parent:
            raise RuntimeError(
                "canonical Python 2 engine parent changed: " + name)
    for (parent_name, child_name), module in (
            tuple(_ENGINE_PARENT_BINDINGS.items())):
        parent = _ENGINE_PARENT_MODULES.get(parent_name)
        try:
            parent_value = (
                None if parent is None else vars(parent).get(child_name))
        except TypeError:
            parent_value = None
        if parent_value is not module:
            raise RuntimeError(
                "canonical Python 2 parent binding changed: %s.%s" % (
                    parent_name,
                    child_name))
    renpy = _sys.modules.get("renpy")
    if (_ENGINE_BACKUP is not None and
            getattr(renpy, "backup", None) is not _ENGINE_BACKUP):
        raise RuntimeError("Python 2 reset baseline changed identity")
    if (_ENGINE_FREE_MEMORY is not None and
            getattr(getattr(renpy, "exports", None), "free_memory", None)
            is not _ENGINE_FREE_MEMORY):
        raise RuntimeError("Python 2 free-memory callable changed identity")
    session = vars(renpy).get("session")
    if _ENGINE_SESSION is None:
        if session is not None:
            raise RuntimeError(
                "Python 2 process session appeared outside its engine family")
    elif session is not _ENGINE_SESSION:
        raise RuntimeError("Python 2 process session changed identity")
    root_store = _sys.modules.get("store")
    if (
            root_store is None or
            _sys.modules.get("renpy.store") is not root_store or
            getattr(renpy, "store", None) is not root_store or
            getattr(getattr(renpy, "exports", None), "store", None)
            is not root_store):
        raise RuntimeError(
            "Python 2 Ren'Py rollback-store aliases diverged")


def _validate_destructive_engine_boundary():
    pass








    for name, module in tuple(_ENGINE_CANONICAL_MODULES.items()):
        if (
                _is_process_native_module(name, module) and
                not _is_exact_engine_native_module(name, module) and
                _sys.modules.get(name) is not module):
            raise RuntimeError(
                "process-owned Python 2 native module identity changed: " +
                name)
    for (parent_name, child_name), module in (
            tuple(_ENGINE_PARENT_BINDINGS.items())):
        module_name = "%s.%s" % (parent_name, child_name)
        if (
                not _is_process_native_module(module_name, module) or
                _is_exact_engine_native_module(module_name, module)):
            continue
        parent = _sys.modules.get(parent_name)
        try:
            parent_value = (
                None if parent is None else vars(parent).get(child_name))
        except TypeError:
            parent_value = None
        if parent_value is not module:
            raise RuntimeError(
                "process-owned Python 2 native parent binding changed: "
                "%s.%s" % (parent_name, child_name))


def _restore_engine_modules():
    _sys.modules.update(_ENGINE_PARENT_MODULES)
    _sys.modules.update(_ENGINE_CANONICAL_MODULES)
    for (parent_name, child_name), module in (
            tuple(_ENGINE_PARENT_BINDINGS.items())):
        parent = _ENGINE_PARENT_MODULES.get(parent_name)
        if parent is not None:
            vars(parent)[child_name] = module


def _remove_transient_modules():
    retained = set(_BASE_MODULES)
    retained.update(_ENGINE_PARENT_MODULES)
    retained.update(_ENGINE_CANONICAL_MODULES)
    for name in sorted(
            tuple(_sys.modules),
            key=lambda value: (value.count("."), value),
            reverse=True):
        if name in retained:
            continue
        module = _sys.modules.get(name)
        parent_name, separator, child_name = name.rpartition(".")
        if separator:
            parent = _sys.modules.get(parent_name)
            try:
                parent_namespace = None if parent is None else vars(parent)
            except TypeError:
                parent_namespace = None
            if (parent_namespace is not None and
                    parent_namespace.get(child_name) is module):
                parent_namespace.pop(child_name, None)
        _sys.modules.pop(name, None)


def _drop_exact_engine_references():
    global _ENGINE_IMPORT_ALL
    global _ENGINE_SESSION_IMPORT_ALL
    global _ENGINE_RELOAD_ALL
    global _ENGINE_BUILTINS
    global _ENGINE_DICTVIEW_METHODS
    global _ENGINE_ACTIVE
    global _ENGINE_SUSPENDED
    global _ENGINE_BACKUP
    global _ENGINE_FREE_MEMORY
    global _ENGINE_SESSION
    global _ENGINE_PYGAME_BASELINE
    global _ENGINE_PYGAME_DORMANT
    global _ENGINE_RESET_MODE
    global _ENGINE_BACKUP_CAPTURE_UNAVAILABLE
    global _ENGINE_MULTIPERSISTENT_ORIGINAL
    global _ENGINE_FONT_LOADER_OWNER
    global _ENGINE_FONT_LOADER_ORIGINAL
    global _ENGINE_FONT_LOADER_WRAPPER
    global _ENGINE_SCRIPT_READER_OWNER
    global _ENGINE_SCRIPT_READER_ORIGINAL
    global _ENGINE_SCRIPT_READER_WRAPPER
    global _ENGINE_RPA2_READER_OWNER
    global _ENGINE_RPA2_READER_ORIGINAL
    global _ENGINE_RPA2_READER_WRAPPER
    global _ENGINE_ALT_RPA_OWNER
    global _ENGINE_ALT_RPA_WRAPPER
    global _ENGINE_LIVE_COMPOSITE_OWNER
    global _ENGINE_LIVE_COMPOSITE_ORIGINAL
    global _ENGINE_LIVE_COMPOSITE_WRAPPER
    global _ENGINE_ATL_NAMED_TRANSFORM_OWNER
    global _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_INIT
    global _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_CALL
    global _ENGINE_ATL_NAMED_TRANSFORM_INIT_WRAPPER
    global _ENGINE_ATL_NAMED_TRANSFORM_CALL_WRAPPER
    global _ENGINE_MEDIA_CHANNEL_OWNER
    global _ENGINE_MEDIA_CHANNEL_ORIGINAL
    global _ENGINE_MEDIA_CHANNEL_WRAPPER

    _ENGINE_CANONICAL_MODULES.clear()
    _ENGINE_PARENT_MODULES.clear()
    _ENGINE_PARENT_BINDINGS.clear()
    _ENGINE_IMPORT_ALL = None
    _ENGINE_SESSION_IMPORT_ALL = None
    _ENGINE_RELOAD_ALL = None
    _ENGINE_BUILTINS = None
    _ENGINE_DICTVIEW_METHODS = None
    _ENGINE_ACTIVE = False
    _ENGINE_SUSPENDED = False
    _ENGINE_BACKUP = None
    _ENGINE_FREE_MEMORY = None
    _ENGINE_SESSION = None
    _ENGINE_SESSION_VALUES.clear()
    _ENGINE_PYGAME_BASELINE = None
    _ENGINE_PYGAME_DORMANT = False
    _ENGINE_RESET_MODE = None
    _ENGINE_BACKUP_CAPTURE_UNAVAILABLE = False
    _ENGINE_MULTIPERSISTENT_ORIGINAL = None
    _ENGINE_FONT_LOADER_OWNER = None
    _ENGINE_FONT_LOADER_ORIGINAL = None
    _ENGINE_FONT_LOADER_WRAPPER = None
    _ENGINE_SCRIPT_READER_OWNER = None
    _ENGINE_SCRIPT_READER_ORIGINAL = None
    _ENGINE_SCRIPT_READER_WRAPPER = None
    _ENGINE_RPA2_READER_OWNER = None
    _ENGINE_RPA2_READER_ORIGINAL = None
    _ENGINE_RPA2_READER_WRAPPER = None
    _ENGINE_ALT_RPA_OWNER = None
    _ENGINE_ALT_RPA_WRAPPER = None
    _ENGINE_LIVE_COMPOSITE_OWNER = None
    _ENGINE_LIVE_COMPOSITE_ORIGINAL = None
    _ENGINE_LIVE_COMPOSITE_WRAPPER = None
    _ENGINE_ATL_NAMED_TRANSFORM_OWNER = None
    _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_INIT = None
    _ENGINE_ATL_NAMED_TRANSFORM_ORIGINAL_CALL = None
    _ENGINE_ATL_NAMED_TRANSFORM_INIT_WRAPPER = None
    _ENGINE_ATL_NAMED_TRANSFORM_CALL_WRAPPER = None
    _ENGINE_MEDIA_CHANNEL_OWNER = None
    _ENGINE_MEDIA_CHANNEL_ORIGINAL = None
    _ENGINE_MEDIA_CHANNEL_WRAPPER = None


def _retire_destructive_engine_graph():
    pass
    errors = []
    if (
            _ENGINE_ACTIVE or
            _SESSION_ENVIRONMENT is not None or
            _SESSION_EXACT_RELEASE is not None or
            _SESSION_PROJECT_ROOT is not None or
            _SESSION_WRITABLE_ROOT is not None or
            _NATIVE_EXTENSION_ROOT is not None or
            _SESSION_DRAW_SCREEN_OWNER is not None or
            _SESSION_DRAW_SCREEN_ORIGINAL is not None or
            _SESSION_DRAW_SCREEN_WRAPPER is not None or
            _SESSION_FRAME_FLIP_BINDING is not None or
            _SESSION_SCREENSHOT_OWNER is not None or
            _SESSION_SCREENSHOT_ORIGINAL is not None or
            _SESSION_SCREENSHOT_WRAPPER is not None or
            _SESSION_QUIT_EVENT_OWNER is not None or
            _SESSION_QUIT_EVENT_ORIGINAL is not None or
            _SESSION_QUIT_EVENT_WRAPPER is not None or
            _SESSION_AUDIO_LIFECYCLE_OWNER is not None or
            _SESSION_AUDIO_LIFECYCLE_ORIGINALS is not None or
            _SESSION_AUDIO_LIFECYCLE_WRAPPERS is not None or
            _SESSION_SCRIPT_FILE_OWNER is not None or
            _SESSION_SCRIPT_FILE_ORIGINAL is not None or
            _SESSION_SCRIPT_FILE_WRAPPER is not None or
            _SESSION_PERIODIC_CALLBACK_BINDING is not None):
        return ("Python 2 exact engine rebind found live session state",)
    if _ENGINE_CANONICAL_MODULES:
        try:
            _validate_destructive_engine_boundary()
            if (_ENGINE_PYGAME_BASELINE is not None and
                    not _ENGINE_PYGAME_DORMANT):
                raise RuntimeError(
                    "Python 2 pygame was not dormant before engine rebind")
        except Exception as error:
            errors.append(
                "%s before Python 2 exact engine rebind: %s" % (
                    type(error).__name__,
                    error))

    live_threads = [
        thread.name for thread in _threading.enumerate()
        if thread.ident is not None and thread.ident not in _BASE_THREAD_IDS
    ]
    if live_threads:
        errors.append("live Python threads: " + ", ".join(live_threads))
    if errors:
        return tuple(errors)

    _sys.path[:] = _BASE_PATH
    _sys.argv[:] = _BASE_ARGV
    _sys.meta_path[:] = _BASE_META_PATH
    _sys.path_hooks[:] = _BASE_PATH_HOOKS
    _sys.path_importer_cache.clear()
    _sys.excepthook = _BASE_EXCEPThOOK
    _sys.displayhook = _BASE_DISPLAYHOOK
    _sys.stdin = _BASE_STDIN
    _sys.stdout = _BASE_STDOUT
    _sys.stderr = _BASE_STDERR
    _warnings.filters[:] = _BASE_WARNINGS
    _tempfile.tempdir = _BASE_TEMPDIR
    _sys.dont_write_bytecode = _BASE_DONT_WRITE_BYTECODE
    try:
        _restore_process_code_bindings()
    except Exception as error:
        errors.append(
            "Python 2 process code-binding restore failed during rebind: %s" %
            (error,))

    current_builtins = vars(_builtin)
    current_builtins.clear()
    current_builtins.update(_BASE_BUILTINS)
    _drop_exact_engine_references()

    def purge_nonbaseline_modules():
        for name in sorted(
                tuple(_sys.modules),
                key=lambda value: (value.count("."), value),
                reverse=True):
            module = _sys.modules.get(name)
            if (name == __name__ or name in _BASE_MODULES or
                    name in _SESSION_STUB_MODULE_NAMES or
                    (_is_process_native_module(name, module) and
                     not _is_exact_engine_native_module(name, module))):
                continue
            parent_name, separator, child_name = name.rpartition(".")
            if separator:
                parent = _sys.modules.get(parent_name)
                try:
                    namespace = None if parent is None else vars(parent)
                except TypeError:
                    namespace = None
                if (namespace is not None and
                        namespace.get(child_name) is module):
                    namespace.pop(child_name, None)
            _sys.modules.pop(name, None)
        for name, module in _BASE_MODULES.items():
            if name != __name__:
                _sys.modules[name] = module

    purge_nonbaseline_modules()
    handlers = getattr(_atexit, "_exithandlers", None)
    if isinstance(handlers, list):
        del handlers[:]
    _gc.collect()
    _gc.collect()
    resurrected = tuple(sorted(
        name for name in _sys.modules
        if _engine_module_name(name)))
    if resurrected:
        errors.append(
            "Python 2 exact engine modules were resurrected during rebind: " +
            ", ".join(resurrected[:16]))
    purge_nonbaseline_modules()
    _gc.collect()
    remaining_engine = tuple(sorted(
        name for name in _sys.modules
        if _engine_module_name(name)))
    if remaining_engine:
        errors.append(
            "Python 2 exact engine modules survived rebind purge: " +
            ", ".join(remaining_engine[:16]))
    purge_nonbaseline_modules()
    _gc.collect()
    purge_nonbaseline_modules()
    remaining = tuple(sorted(
        name for name in _sys.modules
        if (name != __name__ and name not in _BASE_MODULES and
            name not in _SESSION_STUB_MODULE_NAMES and
            not (_is_process_native_module(
                    name, _sys.modules.get(name)) and
                 not _is_exact_engine_native_module(
                    name, _sys.modules.get(name))))))
    if remaining:
        errors.append(
            "Python 2 non-substrate modules survived final rebind purge: " +
            ", ".join(remaining[:16]))
    _sys.modules[__name__] = _CONTROL_MODULE
    return tuple(errors)


def _engine_rebind_session_is_dormant():
    return not (
        _ENGINE_ACTIVE or
        _SESSION_ENVIRONMENT is not None or
        _SESSION_EXACT_RELEASE is not None or
        _SESSION_NATIVE_MODULE_SET_ID is not None or
        _SESSION_PROJECT_ROOT is not None or
        _SESSION_WRITABLE_ROOT is not None or
        _NATIVE_EXTENSION_ROOT is not None or
        _SESSION_FIRST_INTERACTION or
        _SESSION_FIRST_FRAME or
        _SESSION_STARTUP_STAGE != 0 or
        _SESSION_STARTUP_PROBE is not None or
        _SESSION_STARTUP_INITCODE is not None or
        _SESSION_DRAW_SCREEN_OWNER is not None or
        _SESSION_DRAW_SCREEN_ORIGINAL is not None or
        _SESSION_DRAW_SCREEN_WRAPPER is not None or
            _SESSION_FRAME_FLIP_BINDING is not None or
        _SESSION_SCREENSHOT_OWNER is not None or
        _SESSION_SCREENSHOT_ORIGINAL is not None or
        _SESSION_SCREENSHOT_WRAPPER is not None or
        _SESSION_QUIT_EVENT_OWNER is not None or
        _SESSION_QUIT_EVENT_ORIGINAL is not None or
        _SESSION_QUIT_EVENT_WRAPPER is not None or
        _SESSION_AUDIO_LIFECYCLE_OWNER is not None or
        _SESSION_AUDIO_LIFECYCLE_ORIGINALS is not None or
        _SESSION_AUDIO_LIFECYCLE_WRAPPERS is not None or
        _SESSION_SCRIPT_FILE_OWNER is not None or
        _SESSION_SCRIPT_FILE_ORIGINAL is not None or
        _SESSION_SCRIPT_FILE_WRAPPER is not None or
        _SESSION_PERIODIC_CALLBACK_BINDING is not None or
        _SESSION_PENDING_RUNTIME_EXCEPTION is not None)


def _restore_controller_process_surface(meta_path, builtins_baseline):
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
    _warnings.filters[:] = _BASE_WARNINGS
    _tempfile.tempdir = _BASE_TEMPDIR
    _sys.dont_write_bytecode = _BASE_DONT_WRITE_BYTECODE
    _restore_process_code_bindings()

    current_builtins = vars(_builtin)
    current_builtins.clear()
    current_builtins.update(builtins_baseline)


def _publish_native_capabilities_for_next_controller(errors):
    native_control = _sys.modules.get("_zs_renpy_native_control")
    if not _is_process_native_module(
            "_zs_renpy_native_control", native_control):
        errors.append(
            "Python 2 native control lost process-owned identity during "
            "engine suspension")
        return
    capabilities = {
        "_initialize_selected_native_module":
            _SELECTED_NATIVE_INITIALIZER,
        "_selected_native_module_available":
            _SELECTED_NATIVE_MEMBERSHIP,
        "_cleanup_media":
            _PROCESS_NATIVE_MEDIA_CLEANUP,
        "_publish_startup_progress":
            _PROCESS_STARTUP_PUBLISHER,
        "_publish_runtime_exception":
            _PROCESS_RUNTIME_EXCEPTION_PUBLISHER,
        "_publish_frame_viewport": _FRAME_VIEWPORT_PUBLISHER,
    }
    namespace = vars(native_control)
    for name, value in capabilities.items():
        if value is None:
            continue
        if not callable(value):
            errors.append(
                "Python 2 native capability is not callable: " + name)
            continue
        published = namespace.get(name)
        if published is not None and published is not value:
            errors.append(
                "Python 2 native capability changed identity: " + name)
            continue
        namespace[name] = value


def _hide_native_capabilities_after_controller_resume(errors):
    native_control = _sys.modules.get("_zs_renpy_native_control")
    if not _is_process_native_module(
            "_zs_renpy_native_control", native_control):
        errors.append(
            "Python 2 native control lost process-owned identity during "
            "engine resume")
        return
    expected = {
        "_initialize_selected_native_module":
            _SELECTED_NATIVE_INITIALIZER,
        "_selected_native_module_available":
            _SELECTED_NATIVE_MEMBERSHIP,
        "_cleanup_media":
            _PROCESS_NATIVE_MEDIA_CLEANUP,
        "_publish_startup_progress":
            _PROCESS_STARTUP_PUBLISHER,
        "_publish_runtime_exception":
            _PROCESS_RUNTIME_EXCEPTION_PUBLISHER,
        "_publish_frame_viewport": _FRAME_VIEWPORT_PUBLISHER,
    }
    namespace = vars(native_control)
    for name, value in expected.items():
        if value is None:
            continue
        published = namespace.get(name)
        if published is not None and published is not value:
            errors.append(
                "Python 2 native capability changed identity during resume: " +
                name)
            continue
        namespace.pop(name, None)


def _purge_suspended_controller_modules():
    for name in sorted(
            tuple(_sys.modules),
            key=lambda value: (value.count("."), value),
            reverse=True):
        module = _sys.modules.get(name)
        if (
                name == __name__ or
                name in _BASE_MODULES or
                name in _SESSION_STUB_MODULE_NAMES or
                (_is_process_native_module(name, module) and
                 not _is_exact_engine_native_module(name, module))):
            continue
        parent_name, separator, child_name = name.rpartition(".")
        if separator:
            parent = _sys.modules.get(parent_name)
            try:
                namespace = None if parent is None else vars(parent)
            except TypeError:
                namespace = None
            if (
                    namespace is not None and
                    namespace.get(child_name) is module):
                namespace.pop(child_name, None)
        _sys.modules.pop(name, None)
    for name, module in _BASE_MODULES.items():
        if name != __name__:
            _sys.modules[name] = module


def suspend_engine_graph():
    pass
    global _ENGINE_SUSPENDED

    errors = []
    if _ENGINE_SUSPENDED:
        return ("Python 2 exact engine graph is already suspended",)
    if not _engine_rebind_session_is_dormant():
        return ("Python 2 exact engine suspension found live session state",)
    if _ENGINE_CANONICAL_MODULES:
        try:
            _validate_engine_baseline()
            if (
                    _ENGINE_PYGAME_BASELINE is not None and
                    not _ENGINE_PYGAME_DORMANT):
                raise RuntimeError(
                    "Python 2 pygame was not dormant before engine "
                    "suspension")
        except Exception as error:
            errors.append(
                "%s before Python 2 exact engine suspension: %s" % (
                    type(error).__name__,
                    error))

    live_threads = [
        thread.name for thread in _threading.enumerate()
        if thread.ident is not None and thread.ident not in _BASE_THREAD_IDS
    ]
    if live_threads:
        errors.append("live Python threads: " + ", ".join(live_threads))
    if errors:
        return tuple(errors)

    try:
        _restore_exact_engine_builtin_types()
    except Exception as error:
        errors.append(
            "Python 2 built-in type restore failed during suspension: %s" %
            (error,))
    try:
        _restore_controller_process_surface(
            _DORMANT_META_PATH,
            _BASE_BUILTINS)
    except Exception as error:
        errors.append(
            "Python 2 process surface restore failed during suspension: %s" %
            (error,))

    _purge_suspended_controller_modules()
    handlers = getattr(_atexit, "_exithandlers", None)
    if isinstance(handlers, list):
        del handlers[:]
    _gc.collect()
    _gc.collect()
    resurrected = tuple(sorted(
        name for name in _sys.modules
        if _engine_module_name(name)))
    if resurrected:
        errors.append(
            "Python 2 exact engine modules were resurrected during "
            "suspension: " + ", ".join(resurrected[:16]))
    _purge_suspended_controller_modules()
    _gc.collect()
    _purge_suspended_controller_modules()
    remaining = tuple(sorted(
        name for name, module in _sys.modules.items()
        if (
            name != __name__ and
            name not in _BASE_MODULES and
            name not in _SESSION_STUB_MODULE_NAMES and
            not (
                _is_process_native_module(name, module) and
                not _is_exact_engine_native_module(name, module)))))
    if remaining:
        errors.append(
            "Python 2 non-substrate modules survived exact engine "
            "suspension: " + ", ".join(remaining[:16]))
    _publish_native_capabilities_for_next_controller(errors)
    _sys.modules[__name__] = _CONTROL_MODULE
    _ENGINE_SUSPENDED = not errors
    return tuple(errors)


def resume_engine_graph():
    pass
    global _ENGINE_SUSPENDED

    errors = []
    if not _ENGINE_SUSPENDED:
        return ("Python 2 exact engine graph is not suspended",)
    if not _engine_rebind_session_is_dormant():
        return ("Python 2 exact engine resume found live session state",)

    foreign = tuple(sorted(
        name for name, module in _sys.modules.items()
        if (
            _engine_module_name(name) and
            _ENGINE_CANONICAL_MODULES.get(name) is not module)))
    if foreign:
        return (
            "foreign Python 2 exact engine modules were present during "
            "resume: " + ", ".join(foreign[:16]),)

    try:
        _restore_controller_process_surface(
            _BASE_META_PATH,
            _BASE_BUILTINS if _ENGINE_BUILTINS is None
            else _ENGINE_BUILTINS)
    except Exception as error:
        errors.append(
            "Python 2 process surface restore failed during resume: %s" %
            (error,))
    if not errors:
        for name, module in sorted(
                _ENGINE_PARENT_MODULES.items(),
                key=lambda item: (item[0].count("."), item[0])):
            current = _sys.modules.get(name)
            if current is not None and current is not module:
                errors.append(
                    "Python 2 parent identity conflict during resume: " +
                    name)
                continue
            _sys.modules[name] = module
        for name, module in sorted(
                _ENGINE_CANONICAL_MODULES.items(),
                key=lambda item: (item[0].count("."), item[0])):
            current = _sys.modules.get(name)
            if (
                    current is not None and current is not module and
                    not (
                        _is_process_native_module(name, current) and
                        not _is_exact_engine_native_module(name, current))):
                errors.append(
                    "Python 2 module identity conflict during resume: " +
                    name)
                continue
            _sys.modules[name] = module
        for (parent_name, child_name), module in (
                _ENGINE_PARENT_BINDINGS.items()):
            parent = _sys.modules.get(parent_name)
            if parent is None:
                errors.append(
                    "Python 2 parent missing during resume: " + parent_name)
                continue
            vars(parent)[child_name] = module

    if not errors:
        try:
            _resume_exact_engine_builtin_types()
        except Exception as error:
            errors.append(
                "Python 2 built-in type restore failed during resume: %s" %
                (error,))

    _hide_native_capabilities_after_controller_resume(errors)
    _sys.path_importer_cache.clear()
    _ENGINE_SUSPENDED = bool(errors)
    if not errors and _ENGINE_CANONICAL_MODULES:
        try:
            _validate_engine_baseline()
            if (
                    _ENGINE_PYGAME_BASELINE is not None and
                    not _ENGINE_PYGAME_DORMANT):
                raise RuntimeError(
                    "Python 2 resumed pygame was not dormant")
        except Exception as error:
            errors.append(
                "%s after Python 2 exact engine resume: %s" % (
                    type(error).__name__,
                    error))
            _ENGINE_SUSPENDED = True
    _sys.modules[__name__] = _CONTROL_MODULE
    return tuple(errors)


def _ensure_engine_reset_baseline(renpy):
    if _ENGINE_RESET_MODE == _ENGINE_RESET_GRAPH_RETIREMENT:
        if (
                not _ENGINE_BACKUP_CAPTURE_UNAVAILABLE or
                not callable(getattr(renpy, "Backup", None)) or
                not callable(getattr(renpy, "import_all", None))):
            raise RuntimeError(
                "Ren'Py 7 disposable graph boundary is unavailable")
        return
    if _ENGINE_RESET_MODE == _ENGINE_RESET_DESTRUCTIVE_IMPORT:
        if (not callable(getattr(renpy, "import_all", None)) or
                not callable(getattr(renpy, "reload_all", None))):
            raise RuntimeError(
                "pre-Backup Ren'Py destructive reset hooks are unavailable")
        return
    if _ENGINE_RESET_MODE != _ENGINE_RESET_BACKUP:
        raise RuntimeError("Python 2 reset capability was not classified")
    backup = getattr(renpy, "backup", None)
    if backup is None or not callable(getattr(backup, "restore", None)):
        raise RuntimeError("Ren'Py 7 reset baseline is unavailable")
    if _ENGINE_BACKUP is not None and backup is not _ENGINE_BACKUP:
        raise RuntimeError("Ren'Py 7 reset baseline changed identity")


def _restore_engine_session_baseline(renpy):
    renpy_namespace = vars(renpy)
    session = renpy_namespace.get("session")
    if _ENGINE_SESSION is None:
        renpy_namespace.pop("session", None)
        return
    if session is not _ENGINE_SESSION or not isinstance(session, dict):
        raise RuntimeError("Ren'Py 7 process session changed identity")
    session.clear()
    session.update(_ENGINE_SESSION_VALUES)


def _clear_session_compile_caches(renpy):
    python_module = getattr(renpy, "python", None)
    for name in ("py_compile_cache", "old_py_compile_cache"):
        namespace = vars(python_module) if python_module is not None else {}
        if name not in namespace:
            continue
        cache = namespace[name]
        if not isinstance(cache, dict):
            raise RuntimeError(
                "Python 2 Ren'Py %s has an invalid shape" % (name,))
        cache.clear()


def _restore_engine_import_all_baseline(renpy):
    pass








    original = _ENGINE_IMPORT_ALL
    owned_session = _ENGINE_SESSION_IMPORT_ALL
    if not callable(original):
        raise RuntimeError(
            "Python 2 process import lifecycle is unavailable")

    current = getattr(renpy, "import_all", None)
    if current is not original and current is not owned_session:
        raise RuntimeError("Python 2 process import hook changed identity")

    exports = getattr(renpy, "exports", None)
    exported = getattr(exports, "import_all", None)
    if exported is not original and exported is not owned_session:
        raise RuntimeError(
            "Python 2 exported process import hook changed identity")

    renpy.import_all = original
    exports.import_all = original


def _image_cache(renpy):
    display = getattr(renpy, "display", None)
    image_module = getattr(display, "im", None)
    cache = getattr(image_module, "cache", None)
    if image_module is None or cache is None:
        raise RuntimeError("Ren'Py image-cache worker is unavailable")
    return image_module, cache


def _suspend_image_cache_worker(renpy):
    pass
    image_module, cache = _image_cache(renpy)
    del image_module
    quit_cache = getattr(cache, "quit", None)
    thread = getattr(cache, "preload_thread", None)
    is_alive = getattr(thread, "is_alive", None)
    if not callable(quit_cache) or not callable(is_alive):
        raise RuntimeError("Ren'Py image-cache worker cannot be suspended")
    quit_cache()
    if is_alive():
        raise RuntimeError("Ren'Py image-cache worker did not stop")


def _resume_image_cache_worker(renpy):
    pass
    image_module, cache = _image_cache(renpy)
    thread = getattr(cache, "preload_thread", None)
    is_alive = getattr(thread, "is_alive", None)
    if not callable(is_alive):
        raise RuntimeError("Ren'Py image-cache worker cannot be inspected")
    if is_alive():
        return
    reset_module = getattr(image_module, "reset_module", None)
    if not callable(reset_module):
        raise RuntimeError("Ren'Py image-cache worker cannot be resumed")
    reset_module()
    image_module, cache = _image_cache(renpy)
    thread = getattr(cache, "preload_thread", None)
    is_alive = getattr(thread, "is_alive", None)
    if not callable(is_alive) or not is_alive():
        raise RuntimeError("Ren'Py image-cache worker did not resume")


def _invoke_engine_reload(renpy):
    pass









    reload_all = _ENGINE_RELOAD_ALL
    if not callable(reload_all):
        raise RuntimeError("Python 2 Ren'Py reload callable is unavailable")
    namespace = vars(renpy)
    function_globals = getattr(reload_all, "func_globals", None)
    if function_globals is not None and function_globals is not namespace:
        raise RuntimeError("Python 2 Ren'Py reload globals changed identity")
    has_mobile_capability = "mobile" in namespace
    mobile_capability = namespace.get("mobile")
    try:
        if has_mobile_capability:
            namespace["mobile"] = False
        reload_all()
    finally:
        if has_mobile_capability:
            namespace["mobile"] = mobile_capability
            
            
            
            
            exports = getattr(renpy, "exports", None)
            if exports is not None and "mobile" in vars(exports):
                vars(exports)["mobile"] = mobile_capability


class _HostUtterRestart(BaseException):
    pass

    def __init__(self, session_state, first_frame):
        self.session_state = session_state
        self.first_frame = first_frame


def _install_utter_restart_bridge(renpy):
    pass







    global _SESSION_UTTER_RESTART_BINDINGS
    if _SESSION_UTTER_RESTART_BINDINGS:
        raise RuntimeError("Python 2 restart bridge is already active")
    
    
    
    if _ENGINE_RESET_MODE != _ENGINE_RESET_BACKUP:
        return
    bootstrap = _sys.modules.get("renpy.bootstrap")
    function = getattr(bootstrap, "bootstrap", None)
    code = getattr(function, "func_code", None)
    if code is None:
        code = getattr(function, "__code__", None)
    namespace = vars(bootstrap) if bootstrap is not None else None
    exception = getattr(getattr(renpy, "game", None),
                        "UtterRestartException", None)
    if code is None or namespace is None or exception is None:
        return
    original = _ENGINE_RELOAD_ALL
    owners = (renpy, getattr(renpy, "exports", None))
    bindings = []

    def reload_all():
        caller = _sys._getframe(1)
        pending = _sys.exc_info()[1]
        from_bootstrap = (
            caller.f_code is code and caller.f_globals is namespace and
            isinstance(pending, exception))
        if not from_bootstrap:
            return original()
        if (not _ENGINE_ACTIVE or
                _threading.current_thread().ident != _SESSION_OWNER_THREAD_ID):
            raise RuntimeError("Python 2 restart escaped its session owner")
        _validate_engine_baseline()
        session = getattr(renpy, "session", None)
        if session is not _ENGINE_SESSION or not isinstance(session, dict):
            raise RuntimeError("Python 2 same-game restart session is invalid")
        raise _HostUtterRestart(dict(session), bool(_SESSION_FIRST_FRAME))

    for owner in owners:
        if owner is not None and getattr(owner, "reload_all", None) is original:
            owner.reload_all = reload_all
            bindings.append((owner, original, reload_all))
    if not bindings or bindings[0][0] is not renpy:
        raise RuntimeError("Python 2 restart entry point changed identity")
    _SESSION_UTTER_RESTART_BINDINGS = tuple(bindings)


def _restore_utter_restart_bridge():
    global _SESSION_UTTER_RESTART_BINDINGS
    for owner, original, wrapper in _SESSION_UTTER_RESTART_BINDINGS:
        if getattr(owner, "reload_all", None) is wrapper:
            owner.reload_all = original
    _SESSION_UTTER_RESTART_BINDINGS = ()


def restore_same_game_restart(renpy, session_state):
    pass
    session = getattr(renpy, "session", None)
    if (_ENGINE_RESET_MODE != _ENGINE_RESET_BACKUP or
            session is not _ENGINE_SESSION or
            not isinstance(session, dict) or not isinstance(session_state, dict)):
        raise RuntimeError("Python 2 same-game restart carry is invalid")
    session.clear()
    session.update(session_state)


def same_game_restart_should_continue():
    pass
    import _zs_renpy_native_control as native
    pending = native.poll()
    if (not isinstance(pending, (int, long)) or pending < 0 or
            pending & ~_NATIVE_CONTROL_MASK):
        raise RuntimeError("native Ren'Py controls returned an invalid mask")
    return not bool(pending & _NATIVE_CONTROL_STOP)


def _reload_engine_for_reuse(renpy):
    pass
    game = getattr(renpy, "game", None)
    display = getattr(renpy, "display", None)
    if game is None or display is None:
        raise RuntimeError("Ren'Py 7 interface owners are unavailable")
    game_interface = getattr(game, "interface", None)
    display_interface = getattr(display, "interface", None)
    if game_interface is not display_interface:
        raise RuntimeError("Ren'Py 7 interface slots diverged")
    draw = getattr(display, "draw", None)
    if game_interface is None and draw is not None:
        raise RuntimeError("Ren'Py 7 draw owner exists without an interface")
    if draw is not None and not callable(getattr(draw, "quit", None)):
        raise RuntimeError("Ren'Py 7 draw owner cannot be shut down")
    game_log = getattr(game, "log", None)
    if (game_log is not None and
            not isinstance(getattr(game_log, "mutated", None), dict)):
        raise RuntimeError("Ren'Py 7 rollback mutation owner has an invalid shape")

    exports = getattr(renpy, "exports", None)
    free_memory = getattr(exports, "free_memory", None)
    if (not callable(_ENGINE_FREE_MEMORY) or
            free_memory is not _ENGINE_FREE_MEMORY):
        raise RuntimeError("Ren'Py 7 free-memory callable changed identity")

    def no_interface_free_memory():
        return None

    class DormantDraw(object):
        def kill_textures(self):
            return None

        def quit(self):
            return None

        def deinit(self):
            return None

    class DormantMutationLog(object):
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
        _prepare_store_namespace_for_reload()
        _invoke_engine_reload(renpy)
    finally:
        exports.free_memory = _ENGINE_FREE_MEMORY
        if getattr(display, "draw", None) is dormant_draw:
            display.draw = None
        if getattr(game, "log", None) is dormant_log:
            game.log = None
    if _ENGINE_RESET_MODE == _ENGINE_RESET_DESTRUCTIVE_IMPORT:
        
        
        
        game = renpy.game
        for owner, name, retired in (
                (game, "interface", game_interface),
                (display, "interface", display_interface),
                (game, "log", game_log)):
            if retired is not None and getattr(owner, name, None) is retired:
                setattr(owner, name, None)
    _project_embedded_media_capabilities(renpy)
    live_owners = [(key, type(value).__name__) for key, value in (
        ("game.interface", getattr(game, "interface", None)),
        ("display.interface", getattr(display, "interface", None)),
        ("display.draw", getattr(display, "draw", None)),
        ("game.log", getattr(game, "log", None)),
    ) if value is not None]
    if live_owners:
        raise RuntimeError(
            "Ren'Py reload retained display state: %s" % (live_owners,))


def _prepare_store_namespace_for_reload():
    pass
    for name, module in tuple(_sys.modules.items()):
        if not (name.startswith("store") or name == "renpy.store"):
            continue
        namespace = getattr(module, "__dict__", None)
        if _is_rollback_store_namespace(namespace):
            continue
        if name in ("store", "renpy.store"):
            raise RuntimeError(
                "Python 2 Ren'Py root store namespace has an invalid shape: " +
                name)
        
        
        
        
        
        
        _sys.modules.pop(name, None)


def _reset_engine_for_reuse(renpy):
    _ensure_engine_reset_baseline(renpy)
    if _ENGINE_RESET_MODE == _ENGINE_RESET_GRAPH_RETIREMENT:
        
        
        
        
        
        
        _restore_exact_engine_builtin_types()
        _adopt_substrate_native_modules()
        return
    if _ENGINE_RESET_MODE == _ENGINE_RESET_DESTRUCTIVE_IMPORT:
        
        
        
        
        
        
        
        
        
        _reload_engine_for_reuse(renpy)
        _adopt_substrate_native_modules()
        _suspend_image_cache_worker(renpy)
        return
    config_namespace = vars(renpy.config)
    if "reload_modules" in config_namespace:
        reload_modules = config_namespace["reload_modules"]
        if not isinstance(reload_modules, list):
            raise RuntimeError(
                "Python 2 Ren'Py reload_modules has an invalid shape")
        
        
        
        renpy.config.reload_modules = []
    _restore_engine_session_baseline(renpy)
    _reload_engine_for_reuse(renpy)
    _adopt_reset_store_modules(renpy)
    _restore_engine_session_baseline(renpy)
    _ensure_engine_reset_baseline(renpy)
    
    
    
    
    _clear_session_compile_caches(renpy)
    _restore_engine_import_all_baseline(renpy)
    
    
    
    
    _restore_engine_modules()
    
    
    
    _suspend_image_cache_worker(renpy)


class _game_directory_outside_import_path(object):
    pass










    def __enter__(self):
        project = _SESSION_PROJECT_ROOT
        nested = (None if not isinstance(project, basestring)
                  else _os.path.join(project, "game"))
        self.removed = [(index, entry) for index, entry in enumerate(_sys.path)
                        if nested is not None and entry == nested]
        if self.removed:
            _sys.path[:] = [entry for entry in _sys.path if entry != nested]
        return self

    def __exit__(self, *exc_info):
        for index, entry in self.removed:
            if entry not in _sys.path:
                _sys.path.insert(index, entry)
        return False


def arm_session(
        renpy_root,
        native_extension_root,
        exact_release,
        native_module_set_id,
        configuration_flags=0):
    global _SESSION_CONFIGURATION_FLAGS
    if not isinstance(configuration_flags, (int, long)) or configuration_flags < 0 or configuration_flags & ~511:
        raise RuntimeError("invalid Ren'Py session configuration flags")
    _SESSION_CONFIGURATION_FLAGS = configuration_flags
    global _NATIVE_EXTENSION_ROOT
    global _ENGINE_ACTIVE
    global _ENGINE_SESSION_IMPORT_ALL
    global _SESSION_EXACT_RELEASE
    global _SESSION_NATIVE_MODULE_SET_ID
    if _ENGINE_SUSPENDED:
        raise RuntimeError(
            "Python 2 exact engine controller is suspended")
    if _NATIVE_EXTENSION_ROOT is not None:
        raise RuntimeError("Python 2 native extension root is already active")
    if not isinstance(renpy_root, basestring) or not _os.path.isabs(renpy_root):
        raise RuntimeError("Python 2 exact Ren'Py root must be absolute")
    if (not isinstance(native_extension_root, basestring) or
            not _os.path.isabs(native_extension_root)):
        raise RuntimeError(
            "Python 2 substrate native-extension root must be absolute")
    if not isinstance(exact_release, basestring) or not exact_release:
        raise RuntimeError("Python 2 exact release identity is unavailable")
    if (
            not isinstance(native_module_set_id, basestring) or
            not native_module_set_id):
        raise RuntimeError(
            "Python 2 native-module set identity is unavailable")
    _NATIVE_EXTENSION_ROOT = native_extension_root
    _SESSION_EXACT_RELEASE = exact_release
    _SESSION_NATIVE_MODULE_SET_ID = native_module_set_id
    preimport_modules = dict(_sys.modules)
    
    
    
    
    with _game_directory_outside_import_path():
        import renpy
    renpy_file = getattr(renpy, "__file__", None)
    canonical_renpy_root = _os.path.realpath(renpy_root)
    canonical_renpy_file = (
        None if not isinstance(renpy_file, basestring)
        else _os.path.realpath(renpy_file))
    if (canonical_renpy_file is None or
            not (canonical_renpy_file == canonical_renpy_root or
                 canonical_renpy_file.startswith(
                     canonical_renpy_root + _os.sep))):
        raise RuntimeError(
            "Python 2 Ren'Py package escaped the exact engine root")
    reusing_engine = bool(_ENGINE_CANONICAL_MODULES)
    if reusing_engine:
        _ensure_engine_reset_baseline(renpy)
        _validate_engine_baseline()
        _restore_engine_import_all_baseline(renpy)
        original = _ENGINE_IMPORT_ALL
    else:
        original = renpy.import_all
    armed = [False]

    def import_all():
        global _ENGINE_ACTIVE
        if armed[0]:
            return None
        
        
        
        
        
        result = (
            None if reusing_engine
            else _run_initial_import_with_reusable_backup(renpy, original))
        _project_embedded_media_capabilities(renpy)
        reset_mode = _ensure_reusable_engine_backup(renpy)
        _resume_image_cache_worker(renpy)
        if not reusing_engine:
            _capture_engine_baseline(
                renpy,
                preimport_modules,
                original)
            if _ENGINE_RESET_MODE != reset_mode:
                raise RuntimeError(
                    "Python 2 reset capability changed during import")
        else:
            _ensure_engine_reset_baseline(renpy)
            _reactivate_pygame_for_session()
        exports = getattr(renpy, "exports", None)
        if exports is not None:
            exports.import_all = import_all
        launcher = getattr(renpy, "__main__", None)
        if _is_host_session_entry_module(getattr(launcher, "__name__", "")):
            install_reporter = getattr(launcher, "_zs_install_exception_reporter", None)
            if callable(install_reporter):
                install_reporter()
        _install_callbacks(renpy)
        _install_utter_restart_bridge(renpy)
        
        _enter_startup_stage(_STARTUP_STAGE_GAME_RESOURCES)
        _ENGINE_ACTIVE = True
        armed[0] = True
        return result

    _ENGINE_SESSION_IMPORT_ALL = import_all
    renpy.import_all = import_all
    exports = getattr(renpy, "exports", None)
    if exports is not None:
        exports.import_all = import_all
    return renpy


def _shutdown_condition_worker(
        owner,
        thread_name,
        condition_name,
        stop_name,
        worker_label):
    pass







    if owner is None:
        return
    namespace = vars(owner)
    worker_contract = (
        thread_name in namespace or
        condition_name in namespace or
        stop_name in namespace)
    if not worker_contract:
        return
    required = (thread_name, condition_name, stop_name)
    missing = [name for name in required if name not in namespace]
    if missing:
        raise RuntimeError(
            "incomplete %s worker contract: " % (worker_label,) +
            ", ".join(missing))

    worker = namespace[thread_name]
    if worker is None:
        namespace[stop_name] = True
        return
    join = getattr(worker, "join", None)
    is_alive = getattr(worker, "is_alive", None)
    if not callable(is_alive):
        is_alive = getattr(worker, "isAlive", None)
    if not callable(join) or not callable(is_alive):
        raise RuntimeError(
            "%s worker does not expose thread lifecycle methods" % (
                worker_label,))
    if worker is _threading.current_thread():
        raise RuntimeError(
            "%s worker attempted to join itself" % (worker_label,))

    condition = namespace[condition_name]
    acquire = getattr(condition, "acquire", None)
    release = getattr(condition, "release", None)
    notify = getattr(condition, "notify_all", None)
    if not callable(notify):
        notify = getattr(condition, "notifyAll", None)
    if not callable(notify):
        notify = getattr(condition, "notify", None)
    if not callable(acquire) or not callable(release) or not callable(notify):
        raise RuntimeError(
            "%s worker condition has an unexpected shape" % (worker_label,))

    deadline = _time.time() + 6.0
    while is_alive():
        
        
        acquire()
        try:
            namespace[stop_name] = True
            notify()
        finally:
            release()
        remaining = deadline - _time.time()
        if remaining <= 0.0:
            break
        join(min(0.1, remaining))

    if is_alive():
        raise RuntimeError(
            "%s worker exceeded the 6 second shutdown deadline" % (
                worker_label,))
    namespace[thread_name] = None


def _shutdown_save_location_worker(owner):
    if owner is None:
        return
    namespace = vars(owner)
    worker_contract = (
        "scan_thread" in namespace or
        "scan_thread_condition" in namespace or
        "quit_scan_thread" in namespace)
    if worker_contract:
        _shutdown_condition_worker(
            owner,
            "scan_thread",
            "scan_thread_condition",
            "quit_scan_thread",
            "save-location")
        return
    function = namespace.get("quit")
    if callable(function):
        function()


def _shutdown_exact_native_audio(audio_owner):
    pass








    candidates = []
    if audio_owner is not None:
        namespace = vars(audio_owner)
        candidates.extend((
            namespace.get("renpysound"),
            namespace.get("pss"),
        ))
    if not any(candidate is not None for candidate in candidates):
        candidates.extend((
            _sys.modules.get("renpy.audio.renpysound"),
            _sys.modules.get("pysdlsound"),
            _sys.modules.get("pysdlsound.sound"),
        ))

    called = set()
    for owner in candidates:
        function = getattr(owner, "quit", None)
        if not callable(function):
            continue
        identity = id(function)
        if identity in called:
            continue
        called.add(identity)
        function()


def _shutdown_exact_native_media(audio_owner):
    _shutdown_exact_native_audio(audio_owner)
    cleanup = _PROCESS_NATIVE_MEDIA_CLEANUP
    if not callable(cleanup):
        raise RuntimeError(
            "native Ren'Py media cleanup is unavailable")
    cleanup()


def cleanup():
    global _NATIVE_EXTENSION_ROOT
    global _ENGINE_ACTIVE
    global _SESSION_ENVIRONMENT
    global _SESSION_EXACT_RELEASE
    global _SESSION_NATIVE_MODULE_SET_ID
    global _SESSION_PROJECT_ROOT
    global _SESSION_WRITABLE_ROOT
    global _SESSION_FIRST_INTERACTION
    global _SESSION_FIRST_FRAME
    global _SESSION_OWNER_THREAD_ID
    global _SESSION_PENDING_RUNTIME_EXCEPTION
    errors = []
    _restore_utter_restart_bridge()
    globals().get("_zs_game_patches_close", lambda: None)()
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
    retire_engine_graph = _ENGINE_RESET_MODE in (
        _ENGINE_RESET_DESTRUCTIVE_IMPORT,
        _ENGINE_RESET_GRAPH_RETIREMENT,
    )
    
    
    _sys.dont_write_bytecode = True

    renpy = _sys.modules.get("renpy")
    try:
        _restore_legacy_periodic_callback()
    except Exception as error:
        errors.append("legacy periodic callback restore failed: %s" % (error,))
    try:
        _restore_atomic_compiled_script_writer()
    except Exception as error:
        errors.append("compiled-script writer restore failed: %s" % (error,))
    try:
        _restore_preframe_screenshot_guard()
    except Exception as error:
        errors.append("screenshot guard restore failed: %s" % (error,))
    try:
        _restore_display_thread_ownership_guard()
    except Exception as error:
        errors.append("display thread guard restore failed: %s" % (error,))
    try:
        _restore_unread_skip_gate()
        _restore_host_quit_event()
        _restore_icloud_persistent_merge()
    except Exception as error:
        errors.append("host quit-event restore failed: %s" % (error,))
    try:
        _restore_legacy_audio_lifecycle_guard()
    except Exception as error:
        errors.append("audio lifecycle guard restore failed: %s" % (error,))
    try:
        _restore_audio_channel_reserve()
    except Exception as error:
        errors.append("audio channel reserve restore failed: %s" % (error,))
    try:
        _restore_renderer_info_startup()
    except Exception as error:
        errors.append("renderer info restore failed: %s" % (error,))
    _restore_first_draw_probe()
    try:
        _restore_startup_stage_probe()
    except Exception as error:
        errors.append("startup stage probe restore failed: %s" % (error,))
    try:
        _restore_script_load_failure_reasons()
    except Exception as error:
        errors.append("script load reason restore failed: %s" % (error,))
    try:
        _suspend_android_compat()
        _restore_archived_script_shadowing()
        _restore_session_runtime_compat()
        _restore_ios_steam_guard()
    except Exception as error:
        errors.append("archived script shadowing restore failed: %s" % (error,))
    try:
        _restore_parse_error_reports()
    except Exception as error:
        errors.append("parse error report restore failed: %s" % (error,))
    try:
        _restore_fault_snapshot_reports()
    except Exception as error:
        errors.append("fault snapshot report restore failed: %s" % (error,))
    try:
        _restore_foreign_save_reasons()
    except Exception as error:
        errors.append("foreign save reason restore failed: %s" % (error,))
    try:
        _restore_archive_index_failure_reasons()
    except Exception as error:
        errors.append("archive index reason restore failed: %s" % (error,))
    try:
        _restore_unknown_config_reasons()
    except Exception as error:
        errors.append("unknown config reason restore failed: %s" % (error,))
    if renpy is not None:
        audio_owner = getattr(getattr(renpy, "audio", None), "audio", None)
        try:
            _shutdown_condition_worker(
                audio_owner,
                "periodic_thread",
                "lock" if _SESSION_EXACT_RELEASE == "6.99.13" else "periodic_condition",
                "periodic_thread_quit",
                "audio-periodic")
        except Exception as error:
            errors.append("%s during audio-periodic worker shutdown: %s" % (
                type(error).__name__, error))
        candidates = (
            (audio_owner, "quit"),
            (getattr(getattr(getattr(renpy, "display", None), "im", None),
                     "cache", None), "quit"),
            (getattr(getattr(renpy, "display", None), "draw", None), "quit"),
            (getattr(renpy, "importer", None), "quit_importer"),
        )
        for owner, name in candidates:
            function = getattr(owner, name, None)
            if not callable(function):
                continue
            try:
                function()
            except Exception as error:
                errors.append("%s during %s: %s" % (
                    type(error).__name__, name, error))
        try:
            _shutdown_save_location_worker(
                getattr(renpy, "savelocation", None))
        except Exception as error:
            errors.append("%s during save-location worker shutdown: %s" % (
                type(error).__name__, error))

    if renpy is not None and _ENGINE_ACTIVE:
        try:
            _adopt_process_native_modules()
            _restore_pygame_sys_modules_if_mutated()
            _validate_engine_baseline()
            _run_game_pygame_quit_callbacks()
            _reset_engine_for_reuse(renpy)
            _restore_process_code_bindings()
            if retire_engine_graph:
                _validate_destructive_engine_boundary()
            else:
                _validate_engine_baseline()
        except Exception as error:
            errors.append("Python 2 engine reset failed: %s" % (error,))
        _ENGINE_ACTIVE = False

    if renpy is not None and _ENGINE_PYGAME_BASELINE is not None:
        try:
            _shutdown_pygame_for_dormancy()
        except Exception as error:
            errors.append("Python 2 pygame teardown failed: %s" % (error,))

    if renpy is not None:
        try:
            
            
            
            
            
            
            _shutdown_exact_native_media(audio_owner)
        except Exception as error:
            errors.append("%s during final native media shutdown: %s" % (
                type(error).__name__, error))

    _wake_session_threads_for_teardown()
    live_threads = [
        thread for thread in _threading.enumerate()
        if thread.ident is not None and thread.ident not in _BASE_THREAD_IDS
    ]
    for thread in live_threads:
        try:
            thread.join(2.0)
        except Exception as error:
            errors.append("thread join failed: %s" % (error,))
    _restore_session_thread_guards()
    live_threads = [
        thread.name for thread in _threading.enumerate()
        if thread.ident is not None and thread.ident not in _BASE_THREAD_IDS
    ]
    if live_threads:
        errors.append("live Python threads: " + ", ".join(live_threads))

    _restore_py27_sandbox_policy()
    try:
        _capture_process_stdlib_modules(_sys.modules)
    except Exception as error:
        errors.append("process stdlib capture failed: %s" % (error,))
    try:
        _remove_transient_modules()
    except Exception as error:
        errors.append("transient module removal failed: %s" % (error,))
    _sys.modules.update(_BASE_MODULES)
    _restore_engine_modules()
    _sys.modules[__name__] = _CONTROL_MODULE

    _sys.path[:] = _BASE_PATH
    _sys.argv[:] = _BASE_ARGV
    _sys.meta_path[:] = _BASE_META_PATH
    _sys.path_hooks[:] = _BASE_PATH_HOOKS
    _sys.path_importer_cache.clear()
    _sys.excepthook = _BASE_EXCEPThOOK
    _sys.displayhook = _BASE_DISPLAYHOOK
    _sys.stdin = _BASE_STDIN
    _sys.stdout = _BASE_STDOUT
    _sys.stderr = _BASE_STDERR
    _warnings.filters[:] = _BASE_WARNINGS
    _tempfile.tempdir = _BASE_TEMPDIR
    _sys.dont_write_bytecode = _BASE_DONT_WRITE_BYTECODE

    current_builtins = vars(_builtin)
    current_builtins.clear()
    current_builtins.update(
        _BASE_BUILTINS
        if _ENGINE_BUILTINS is None
        else _ENGINE_BUILTINS)
    _restore_py27_sandbox_policy()

    try:
        _restore_process_codecs()
    except Exception as error:
        errors.append("UTF-8 codec restore failed: %s" % (error,))
    try:
        _restore_process_code_bindings()
    except Exception as error:
        errors.append("process code-binding restore failed: %s" % (error,))
    try:
        _locale.getpreferredencoding = _embedded_preferred_encoding
        if _locale.getpreferredencoding(False) != "utf-8":
            raise RuntimeError("preferred encoding changed")
    except Exception as error:
        errors.append("UTF-8 locale restore failed: %s" % (error,))

    handlers = getattr(_atexit, "_exithandlers", None)
    if isinstance(handlers, list):
        del handlers[:]
    if _SESSION_ENVIRONMENT is not None:
        _os.environ.clear()
        _os.environ.update(_SESSION_ENVIRONMENT)
    try:
        _leave_game_working_directory()
    except Exception as error:
        errors.append("working directory restore failed: %s" % (error,))
    _SESSION_ENVIRONMENT = None
    _SESSION_EXACT_RELEASE = None
    _SESSION_NATIVE_MODULE_SET_ID = None
    _SESSION_PROJECT_ROOT = None
    _SESSION_WRITABLE_ROOT = None
    _SESSION_FIRST_INTERACTION = False
    _SESSION_FIRST_FRAME = False
    _SESSION_OWNER_THREAD_ID = None
    _SESSION_PENDING_RUNTIME_EXCEPTION = None
    _NATIVE_EXTENSION_ROOT = None
    _PROCESS_STDLIB_ORIGIN_CACHE.clear()
    if retire_engine_graph and not errors:
        rebind_errors = _retire_destructive_engine_graph()
        errors.extend(rebind_errors)
    try:
        if retire_engine_graph:
            _validate_destructive_engine_boundary()
        else:
            _validate_engine_baseline()
    except Exception as error:
        errors.append("canonical engine validation failed: %s" % (error,))
    _gc.collect()
    _gc.collect()
    return tuple(errors)


def _run_initial_import_with_reusable_backup(renpy, pristine_import_all):
    pass
    names = getattr(renpy, "name_blacklist", None)
    backup = getattr(renpy, "Backup", None)
    visitor = getattr(backup, "backup_module", None)
    if not isinstance(names, set) or not callable(visitor):
        return _run_py27_engine_import_with_backup(renpy, pristine_import_all)
    names.update((
        "renpy.display.screen.profile_log",
        "renpy.sl2.slast.profile_log",
        "renpy.memory.memory_log",
    ))
    backup_blacklist = getattr(renpy, "backup_blacklist", ())
    type_blacklist = getattr(renpy, "type_blacklist", ())

    def visit(instance, module):
        try:
            mod_name = vars(module).get("__name__")
        except TypeError:
            mod_name = None
        if (isinstance(mod_name, basestring) and
                mod_name.startswith("renpy") and
                mod_name not in backup_blacklist and
                not mod_name.startswith("renpy.styledata")):
            namespace = vars(module)
            guarded_io_open = vars(_sys.modules["io"]).get("open")
            guarded_builtin_open = vars(_builtin).get("open")
            for field, value in tuple(namespace.items()):
                if field.startswith("__") and field.endswith("__"):
                    continue
                if isinstance(value, type_blacklist):
                    continue
                qualified_name = mod_name + "." + field
                if qualified_name in names:
                    continue
                if value is guarded_io_open or value is guarded_builtin_open:
                    names.add(qualified_name)
                    continue
                try:
                    _cPickle.dumps(value, _cPickle.HIGHEST_PROTOCOL)
                except Exception:
                    names.add(qualified_name)
        return visitor(instance, module)

    backup.backup_module = visit
    try:
        return _run_py27_engine_import_with_backup(renpy, pristine_import_all)
    finally:
        backup.backup_module = visitor.im_func
