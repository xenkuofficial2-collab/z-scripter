pass












import time as _zsp_time

try:
    _ZSP_INTEGER_TYPES = (int, long)
except NameError:
    _ZSP_INTEGER_TYPES = (int,)

_ZSP_PUBLISHER = None
_ZSP_REPORTER = None


class _ZSProgressReporter(object):
    def __init__(self, exports, publisher, clock=None):
        self.publisher = publisher
        self.clock = clock or getattr(_zsp_time, "monotonic", _zsp_time.time)
        namespace = vars(exports) if exports is not None else {}
        self.seen = namespace.get("count_seen_dialogue_blocks")
        self.total = namespace.get("count_dialogue_blocks")
        self.last = None
        self.last_sample_time = None
        self.armed = False
        self.closed = False

    def poll(self, interaction=False, force=False):
        if self.closed:
            return
        self.armed = self.armed or interaction
        if not self.armed or not callable(self.publisher):
            return
        try:
            now = self.clock()
            if not force and self.last_sample_time is not None:
                elapsed = now - self.last_sample_time
                if 0 <= elapsed < 0.25:
                    return
            self.last_sample_time = now
            snapshot = self.sample()
            if snapshot == self.last:
                return
            
            
            self.publisher(*snapshot)
            self.last = snapshot
        except Exception:
            
            pass

    def sample(self):
        if not callable(self.seen) or not callable(self.total):
            return (2, 0, 0)  
        try:
            seen, total = self.seen(), self.total()
        except Exception:
            return (4, 0, 0)  
        if (type(seen) not in _ZSP_INTEGER_TYPES or
                type(total) not in _ZSP_INTEGER_TYPES or
                seen < 0 or total < 0 or seen > total or
                seen > 0x7fffffffffffffff or total > 0x7fffffffffffffff):
            return (3, 0, 0)  
        return (1, seen, total)

    def close(self):
        self.poll(force=True)
        self.closed = True
        self.seen = self.total = self.publisher = None


def _zs_progress_install(renpy, native):
    global _ZSP_PUBLISHER, _ZSP_REPORTER
    if _ZSP_REPORTER is not None:
        _ZSP_REPORTER.close()
    namespace = vars(native)
    publisher = namespace.pop("_publish_game_progress", None)
    if publisher is not None:
        _ZSP_PUBLISHER = publisher
    try:
        import sys
        exports = sys.modules.get("renpy.exports")
        _ZSP_REPORTER = _ZSProgressReporter(exports, _ZSP_PUBLISHER)
    except Exception:
        _ZSP_REPORTER = None


def _zs_progress_poll(interaction=False):
    if _ZSP_REPORTER is not None:
        _ZSP_REPORTER.poll(interaction=interaction)


def _zs_progress_close():
    global _ZSP_REPORTER
    if _ZSP_REPORTER is not None:
        _ZSP_REPORTER.close()
    _ZSP_REPORTER = None














import ast as _zsv_ast
import binascii as _zsv_binascii
import collections as _zsv_collections
import functools as _zsv_functools
import itertools as _zsv_itertools
import json as _zsv_json
import os as _zsv_os
import re as _zsv_re
import sys as _zsv_sys
import traceback as _zsv_traceback
import types as _zsv_types

try:
    _zsv_text_type = unicode
    _ZSV_PY2 = True
except NameError:
    _zsv_text_type = str
    _ZSV_PY2 = False

_ZSV_SESSION = None
_ZSV_PROTOCOL = 1
_ZSV_DIRECTORY = "variables-v1"
_ZSV_MAX_INBOX_BYTES = 524288
_ZSV_MAX_OUTBOX_BYTES = 1048576
_ZSV_MAX_REQUESTS = 64
_ZSV_MAX_ID = 64
_ZSV_MAX_COMPONENTS = 64
_ZSV_MAX_PAGE = 500
_ZSV_SORT_LIMIT = 20000
_ZSV_SCAN_CHILDREN = 10000
_ZSV_PREVIEW = 160
_ZSV_DETAIL = 4096
_ZSV_MAX_TEXT = 65536
_ZSV_MAX_LABEL = 512
_ZSV_MAX_WATCH = 64
_ZSV_MAX_OUTPUT = 16384
_ZSV_MAX_TRACEBACK = 8192
_ZSV_SCAN_VISITS = 400000
_ZSV_SCAN_CANDIDATES = 20000
_ZSV_SCAN_RESULTS = 500
_ZSV_MAX_SCANS = 4
_ZSV_TICK_BUDGET = 0.006
_ZSV_IDLE_PROBE = 1.0
_ZSV_PROGRESS_INTERVAL = 0.25
_ZSV_FINISHED_IDS = 4096
_ZSV_IDENTIFIER = _zsv_re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")
_ZSV_DEFINITION = _zsv_re.compile(r"(?:def|class)\s+([A-Za-z_][A-Za-z0-9_]*)")
_ZSV_ASSIGNMENT = _zsv_re.compile(r"([A-Za-z_][A-Za-z0-9_]*(?:\s*,\s*[A-Za-z_][A-Za-z0-9_]*)*)\s*=(?!=)")
_ZSV_IMPORT = _zsv_re.compile(r"(?:from\s+\S+\s+)?import\s+(.+)")
_ZSV_LONE_SURROGATE = _zsv_re.compile(
    u"[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]")
_ZSV_QUOTED = _zsv_re.compile(u"[\\\\'\\x00-\\x1f\\x7f]")
_ZSV_ESCAPES = {u"\\": u"\\\\", u"'": u"\\'", u"\n": u"\\n", u"\r": u"\\r", u"\t": u"\\t"}
_ZSV_SCALARS = ("none", "bool", "int", "float", "str", "bytes")
_ZSV_CONTAINERS = ("list", "tuple", "dict", "set", "frozenset", "namespace", "object")
_ZSV_CODE = ("module", "class", "function")
_ZSV_OPS = ("info", "list", "get", "set", "increment", "delete", "add", "watch", "eval", "scan_discard", "snapshot")
_ZSV_JOBS = ("scan", "narrow")
_ZSV_ADVANCED = ("config", "preferences")


_ZSV_ENGINE_STORES = frozenset((
    "achievement", "audio", "build", "bubble", "director", "gui", "iap",
    "layeredimage", "updater"))
_ZSV_ENGINE_TYPES = (
    "display.core.Displayable", "character.ADVCharacter", "ui.Action", "ui.BarValue",
    "curry.Curry", "curry.Partial", "style.StyleCore", "style.Style",
    "persistent.Persistent", "preferences.Preferences", "text.font.FontGroup")
_ZSV_SAFE_REPR_MODULES = ("builtins", "__builtin__", "datetime", "decimal", "fractions")
_ZSV_LITERAL_CALLS = {"set": set, "frozenset": frozenset, "tuple": tuple, "list": list, "dict": dict}
_ZSV_MISSING = object()
_zsv_clock = getattr(_zsp_time, "perf_counter", _zsp_time.time)
_ZSV_FUNCTION_TYPES = tuple(item for item in (
    _zsv_types.FunctionType, _zsv_types.BuiltinFunctionType, _zsv_types.MethodType,
    getattr(_zsv_types, "MethodWrapperType", None), getattr(_zsv_types, "WrapperDescriptorType", None),
    getattr(_zsv_types, "MethodDescriptorType", None),
    getattr(_zsv_types, "ClassMethodDescriptorType", None),
    _zsv_functools.partial, staticmethod, classmethod, property) if isinstance(item, type))
_ZSV_CLASS_TYPES = tuple(item for item in (type, getattr(_zsv_types, "ClassType", None))
                         if isinstance(item, type))


class _ZSVError(Exception):
    def __init__(self, code, message, **details):
        Exception.__init__(self, message)
        self.code = code
        self.message = message
        self.details = details

    def payload(self):
        value = dict(self.details)
        value["code"] = self.code
        value["message"] = _zsv_text(self.message, 2000)
        return value


class _ZSVRoot(object):
    pass
    __slots__ = ("namespace", "mapping", "target", "store")

    def __init__(self, namespace, mapping, target, store):
        self.namespace = namespace
        self.mapping = mapping
        self.target = target
        self.store = store


class _ZSVOutput(object):
    pass
    def __init__(self):
        self.parts = []
        self.size = 0
        self.truncated = False
        self.softspace = 0

    def write(self, text):
        text = _zsv_text(text)
        room = _ZSV_MAX_OUTPUT - self.size
        if len(text) > room:
            text = text[:max(room, 0)]
            self.truncated = True
        if text:
            self.parts.append(text)
            self.size += len(text)

    def writelines(self, lines):
        for line in lines:
            self.write(line)

    def flush(self):
        pass

    def isatty(self):
        return False

    def text(self):
        return u"".join(self.parts)


def _zsv_text(value, limit=None):
    pass
    if not isinstance(value, _zsv_text_type):
        if isinstance(value, bytes):
            value = value.decode("utf-8", "replace")
        else:
            try:
                value = _zsv_text_type(value)
            except Exception:
                try:
                    value = _zsv_text_type(repr(value))
                except Exception:
                    value = u"<%s>" % type(value).__name__
    if limit is not None and len(value) > limit:
        value = value[:limit]
    return _ZSV_LONE_SURROGATE.sub(u"\ufffd", value)


def _zsv_quote(text):
    def escape(match):
        character = match.group(0)
        return _ZSV_ESCAPES.get(character) or u"\\x%02x" % ord(character)
    return u"'" + _ZSV_QUOTED.sub(escape, text) + u"'"


def _zsv_int_text(value):
    try:
        return _zsv_text_type(int(value))
    except ValueError:
        
        return u"<int of %d bits>" % int(value).bit_length()


def _zsv_float_text(value):
    return _zsv_text(repr(float(value)))


def _zsv_split(component):
    if (not isinstance(component, _zsv_text_type) or len(component) < 2
            or component[1] != u":" or component[0] not in u"aikm"
            or len(component) > _ZSV_MAX_TEXT):
        raise _ZSVError("invalid_path", "The variable path is malformed.")
    return component[0], component[2:]


def _zsv_key_label(text):
    tag, rest = text[:2], text[2:]
    if tag == u"n:":
        return u"None"
    if tag == u"b:":
        return u"True" if rest == u"1" else u"False"
    if tag in (u"i:", u"f:"):
        return rest
    if tag == u"s:":
        return _zsv_quote(rest)
    if tag == u"y:":
        try:
            data = _zsv_binascii.unhexlify(rest.encode("ascii"))
            return (u"b" if _ZSV_PY2 else u"") + _zsv_text(repr(data))
        except Exception:
            return u"<bytes>"
    if tag == u"t:":
        try:
            items = [_zsv_key_label(item) for item in _zsv_json.loads(rest)]
        except Exception:
            return u"(...)"
        return u"(" + u", ".join(items) + (u",)" if len(items) == 1 else u")")
    return u"<object>"


def _zsv_literal_node(node, depth):
    if depth > 100:
        raise ValueError("The literal is nested too deeply.")
    name = type(node).__name__
    if name == "Expression":
        return _zsv_literal_node(node.body, depth + 1)
    if name in ("Constant", "NameConstant"):
        value = node.value
        if value is None or isinstance(value, (bool, int, float, bytes, _zsv_text_type)) or (
                _ZSV_PY2 and isinstance(value, _ZSP_INTEGER_TYPES)):
            return value
        raise ValueError("Only Python literals are allowed here.")
    if name == "Num":
        if isinstance(node.n, complex):
            raise ValueError("Complex numbers are not supported.")
        return node.n
    if name in ("Str", "Bytes"):
        return node.s
    if name == "Name" and node.id in ("None", "True", "False"):
        return {"None": None, "True": True, "False": False}[node.id]
    if name == "Tuple":
        return tuple(_zsv_literal_node(item, depth + 1) for item in node.elts)
    if name == "List":
        return [_zsv_literal_node(item, depth + 1) for item in node.elts]
    if name == "Set":
        return set(_zsv_literal_node(item, depth + 1) for item in node.elts)
    if name == "Dict":
        if any(key is None for key in node.keys):
            raise ValueError("Only Python literals are allowed here.")
        return dict((_zsv_literal_node(key, depth + 1), _zsv_literal_node(value, depth + 1))
                    for key, value in zip(node.keys, node.values))
    if name == "UnaryOp" and type(node.op).__name__ in ("USub", "UAdd"):
        operand = _zsv_literal_node(node.operand, depth + 1)
        if isinstance(operand, bool) or not isinstance(operand, _ZSP_INTEGER_TYPES + (float,)):
            raise ValueError("Only Python literals are allowed here.")
        return -operand if type(node.op).__name__ == "USub" else operand
    if (name == "Call" and type(node.func).__name__ == "Name"
            and node.func.id in _ZSV_LITERAL_CALLS and not node.keywords
            and len(node.args) <= 1 and not getattr(node, "starargs", None)
            and not getattr(node, "kwargs", None)
            and not any(type(item).__name__ == "Starred" for item in node.args)):
        argument = _zsv_literal_node(node.args[0], depth + 1) if node.args else ()
        return _ZSV_LITERAL_CALLS[node.func.id](argument)
    raise ValueError("Only Python literals are allowed here. Use an expression instead.")


def _zsv_parse_literal(text):
    flags = _zsv_ast.PyCF_ONLY_AST
    if _ZSV_PY2:
        import __future__
        flags |= __future__.unicode_literals.compiler_flag
    try:
        tree = compile(text.strip(), "<literal>", "eval", flags, True)
        return _zsv_literal_node(tree, 0)
    except (SyntaxError, ValueError, TypeError, OverflowError, MemoryError, RuntimeError) as error:
        raise _ZSVError("invalid_value", _zsv_text(error) or "The literal is not valid.")


def _zsv_sort_key(value):
    if isinstance(value, _ZSP_INTEGER_TYPES + (float,)):
        return (0, value, u"")
    if isinstance(value, (_zsv_text_type, bytes)):
        text = _zsv_text(value)
        return (1, 0, text.lower())
    return (2, 0, _zsv_text(type(value).__name__))


def _zsv_traceback_text():
    try:
        text = _zsv_text(u"".join(_zsv_text(line) for line in
                                  _zsv_traceback.format_exception(*_zsv_sys.exc_info())))
    except Exception:
        return u""
    if len(text) > _ZSV_MAX_TRACEBACK:
        text = u"\u2026" + text[-_ZSV_MAX_TRACEBACK:]
    return text


def _zsv_items(mapping):
    
    return getattr(mapping, "iteritems", mapping.items)()


def _zsv_encode(value):
    return _zsv_json.dumps(value, ensure_ascii=True, separators=(",", ":"), allow_nan=False)


class _ZSVPreview(object):
    pass
    def __init__(self, session, limit):
        self.session = session
        self.limit = limit
        self.parts = []
        self.size = 0
        self.active = set()

    def put(self, text):
        if self.size < self.limit:
            self.parts.append(text)
            self.size += len(text)

    def text(self):
        text = u"".join(self.parts)
        if len(text) > self.limit:
            text = text[:self.limit - 1] + u"\u2026"
        return text

    def render(self, value, depth):
        if self.size >= self.limit:
            return
        session = self.session
        kind = session.kind(value)
        if kind == "none":
            self.put(u"None")
        elif kind == "bool":
            self.put(u"True" if value else u"False")
        elif kind == "int":
            self.put(_zsv_int_text(value))
        elif kind == "float":
            self.put(_zsv_float_text(value))
        elif kind == "str":
            self.put(_zsv_quote(_zsv_text(value[:self.limit])))
        elif kind == "bytes":
            self.put(_zsv_text(repr(value[:self.limit])))
        elif kind in ("list", "tuple", "dict", "set", "frozenset"):
            self.render_container(value, kind, depth)
        elif kind == "namespace":
            if isinstance(value, _ZSVRoot):
                self.put(u"<%s>" % session.namespace_label(value.namespace))
            else:
                self.put(u"<store %s>" % session.namespace_label(session.store_name_of(value)))
        elif kind == "module":
            self.put(u"<module %s>" % _zsv_text(getattr(value, "__name__", u"?")))
        elif kind == "class":
            self.put(u"<class %s>" % _zsv_text(getattr(value, "__name__", u"?")))
        elif kind == "function":
            name = getattr(value, "__name__", None) or getattr(getattr(value, "func", None), "__name__", None)
            self.put(u"<function %s>" % _zsv_text(name or session.type_name(value)))
        elif kind == "object":
            self.render_object(value, depth)
        elif isinstance(value, (bytearray, memoryview)):
            self.put(u"<%s of %d bytes>" % (session.type_name(value), len(value)))
        else:
            cls = type(value)
            if getattr(cls, "__module__", None) in _ZSV_SAFE_REPR_MODULES:
                self.put(_zsv_text(repr(value), self.limit))
            else:
                self.put(u"<%s>" % session.type_name(value))

    def render_container(self, value, kind, depth):
        size = len(value)
        prefix = u""
        if kind == "tuple" and type(value) is not tuple:
            prefix = self.session.type_name(value)
        if kind == "set" and size == 0:
            self.put(u"set()")
            return
        if kind == "frozenset" and size == 0:
            self.put(u"frozenset()")
            return
        brackets = {"list": (u"[", u"]"), "tuple": (u"(", u")"), "dict": (u"{", u"}"),
                    "set": (u"{", u"}"), "frozenset": (u"frozenset({", u"})")}[kind]
        if id(value) in self.active or (depth <= 0 and size):
            self.put(prefix + brackets[0] + u"\u2026" + brackets[1])
            return
        self.active.add(id(value))
        try:
            self.put(prefix + brackets[0])
            items = _zsv_items(value) if kind == "dict" else value
            for index, item in enumerate(items):
                if index:
                    self.put(u", ")
                if self.size >= self.limit:
                    break
                if kind == "dict":
                    self.render(item[0], depth - 1)
                    self.put(u": ")
                    self.render(item[1], depth - 1)
                else:
                    self.render(item, depth - 1)
            if kind == "tuple" and size == 1:
                self.put(u",")
            self.put(brackets[1])
        finally:
            self.active.discard(id(value))

    def render_object(self, value, depth):
        name = self.session.type_name(value)
        if depth <= 0 or id(value) in self.active:
            self.put(u"<%s>" % name)
            return
        self.active.add(id(value))
        try:
            self.put(name + u"(")
            count = 0
            for attribute, item in self.session.attributes(value):
                if attribute.startswith("_"):
                    continue
                if count:
                    self.put(u", ")
                if self.size >= self.limit:
                    break
                self.put(_zsv_text(attribute) + u"=")
                self.render(item, depth - 1)
                count += 1
            self.put(u")")
        finally:
            self.active.discard(id(value))


class _ZSVariableSession(object):
    def __init__(self, renpy, temporary_root):
        self.renpy = renpy
        self.root = _zsv_os.path.join(temporary_root, _ZSV_DIRECTORY)
        self.inbox_path = _zsv_os.path.join(self.root, "inbox.json")
        self.outbox_path = _zsv_os.path.join(self.root, "outbox.json")
        self.staging_path = _zsv_os.path.join(self.root, "outbox.pending")
        self.active = False
        self.bound = False
        self.next_probe = 0.0
        self.inbox_key = None
        self.engine_names = None
        self.engine_job = None
        self.revision = 0
        self.store_dicts = {}
        self.store_names = {}
        self.store_module_type = None
        self.set_types = (set,)
        self.engine_types = ()
        self.revertable_types = {}
        self.revertable_classes = ()
        self.control_types = ()
        self.reset(None)

    

    def reset(self, session_id):
        self.session_id = session_id
        self.requests = []
        self.responses = _zsv_collections.OrderedDict()
        self.finished = _zsv_collections.OrderedDict()
        self.scans = _zsv_collections.OrderedDict()
        self.scan_sequence = 0
        self.job = None
        self.job_progress = None
        self.written_progress = None
        self.next_progress_write = 0.0
        self.dirty = True
        self.pending_control = None

    def poll(self):
        now = _zsv_clock()
        if not self.active and now < self.next_probe:
            return None
        try:
            status = _zsv_os.stat(self.inbox_path)
        except OSError:
            self.active = False
            self.next_probe = now + _ZSV_IDLE_PROBE
            return None
        if not self.active:
            self.active = True
            self.inbox_key = None
        key = (status.st_ino, getattr(status, "st_mtime_ns", status.st_mtime), status.st_size)
        if key != self.inbox_key:
            self.inbox_key = key
            self.accept_inbox(self.read_inbox(status.st_size))
        if self.session_id is None:
            return None
        deadline = now + _ZSV_TICK_BUDGET
        try:
            if not self.bound:
                self.bind()
            if self.engine_names is None:
                self.prepare_engine_names(deadline)
            if self.engine_names is not None:
                self.run_requests(deadline)
                if self.job is not None:
                    self.advance_job(max(deadline, _zsv_clock() + 0.002))
        except Exception:
            pass
        try:
            self.write_outbox(now)
        except Exception:
            pass
        control, self.pending_control = self.pending_control, None
        return control

    def read_inbox(self, size):
        if size > _ZSV_MAX_INBOX_BYTES:
            return None
        try:
            with open(self.inbox_path, "rb") as stream:
                raw = stream.read(_ZSV_MAX_INBOX_BYTES + 1)
            if len(raw) > _ZSV_MAX_INBOX_BYTES:
                return None
            value = _zsv_json.loads(raw.decode("utf-8"))
        except (IOError, OSError, ValueError, UnicodeError):
            return None
        return value if isinstance(value, dict) else None

    def accept_inbox(self, value):
        if value is None or value.get("protocol") != _ZSV_PROTOCOL:
            return
        session_id = value.get("session_id")
        if not isinstance(session_id, _zsv_text_type) or not 0 < len(session_id) <= 128:
            return
        if session_id != self.session_id:
            self.reset(session_id)
            self.bound = False
        requests = value.get("requests")
        accepted = []
        seen = set()
        for request in (requests if isinstance(requests, list) else [])[:_ZSV_MAX_REQUESTS]:
            if not isinstance(request, dict):
                continue
            identifier = request.get("id")
            if (not isinstance(identifier, _zsv_text_type) or not 0 < len(identifier) <= _ZSV_MAX_ID
                    or identifier in seen):
                continue
            seen.add(identifier)
            accepted.append(request)
        self.requests = accepted
        
        for identifier in list(self.responses):
            if identifier not in seen:
                del self.responses[identifier]
                self.finished[identifier] = True
                self.dirty = True
        while len(self.finished) > _ZSV_FINISHED_IDS:
            self.finished.popitem(last=False)
        if self.job is not None and self.job[0] not in seen:
            self.job = None
            self.job_progress = None
            self.dirty = True

    def run_requests(self, deadline):
        for request in self.requests:
            identifier = request["id"]
            if (identifier in self.responses or identifier in self.finished
                    or (self.job is not None and self.job[0] == identifier)):
                continue
            op = request.get("op")
            if op in _ZSV_JOBS:
                if self.job is None:
                    generator = self.job_scan(request) if op == "scan" else self.job_narrow(request)
                    self.job = [identifier, op, generator]
                    self.job_progress = 0
                    self.dirty = True
                continue
            self.finish(identifier, self.execute(request))
            if _zsv_clock() >= deadline:
                break

    def execute(self, request):
        op = request.get("op")
        if op not in _ZSV_OPS:
            return {"ok": False, "error": {"code": "unsupported", "message": "Unknown operation."}}
        try:
            return {"ok": True, "result": getattr(self, "op_" + op)(request)}
        except _ZSVError as error:
            return {"ok": False, "error": error.payload()}
        except Exception as error:
            return {"ok": False, "error": self.exception_payload(error)}

    def exception_payload(self, error):
        return {"code": "exception", "exception": _zsv_text(type(error).__name__),
                "message": _zsv_text(error, 2000), "traceback": _zsv_traceback_text()}

    def finish(self, identifier, response):
        response = dict(response)
        response["id"] = identifier
        try:
            encoded = _zsv_encode(response)
        except Exception:
            encoded = _zsv_encode({"id": identifier, "ok": False, "error": {
                "code": "encoding", "message": "The result could not be encoded."}})
        if len(encoded) > _ZSV_MAX_OUTBOX_BYTES - 4096:
            encoded = _zsv_encode({"id": identifier, "ok": False, "error": {
                "code": "too_large", "message": "The result is too large to send."}})
        self.responses[identifier] = encoded
        self.dirty = True

    def advance_job(self, deadline):
        identifier, op, generator = self.job
        try:
            while True:
                step = next(generator)
                if isinstance(step, tuple):
                    self.finish(identifier, {"ok": True, "result": step[1]})
                    break
                self.job_progress = step
                if _zsv_clock() >= deadline:
                    return
        except StopIteration:
            self.finish(identifier, {"ok": False, "error": {
                "code": "exception", "message": "The job ended without a result."}})
        except _ZSVError as error:
            self.finish(identifier, {"ok": False, "error": error.payload()})
        except Exception as error:
            self.finish(identifier, {"ok": False, "error": self.exception_payload(error)})
        self.job = None
        self.job_progress = None

    def context_flags(self):
        store = self.store_dicts.get("store")
        try:
            return {"main_menu": bool(store.get("main_menu", False)),
                    "game_menu": bool(store.get("_menu", False))}
        except Exception:
            return {"main_menu": False, "game_menu": False}

    def write_outbox(self, now):
        progress_changed = (self.job is not None and self.job_progress != self.written_progress
                            and now >= self.next_progress_write)
        if not self.dirty and not progress_changed:
            return
        job = None
        if self.job is not None:
            job = {"id": self.job[0], "op": self.job[1], "progress": int(self.job_progress or 0)}
        status = {"job": job, "preparing": self.engine_names is None,
                  "context": self.context_flags()}
        header = '{"protocol":%d,"session_id":%s,"revision":%d,"status":%s,"responses":[' % (
            _ZSV_PROTOCOL, _zsv_encode(self.session_id), self.revision + 1, _zsv_encode(status))
        parts = []
        size = len(header) + 2
        for encoded in self.responses.values():
            if size + len(encoded) + 1 > _ZSV_MAX_OUTBOX_BYTES:
                break
            parts.append(encoded)
            size += len(encoded) + 1
        raw = header + ",".join(parts) + "]}"
        if not isinstance(raw, bytes):
            raw = raw.encode("ascii")
        try:
            
            with open(self.staging_path, "wb") as stream:
                stream.write(raw)
            _zsv_os.rename(self.staging_path, self.outbox_path)
        except (IOError, OSError):
            return
        self.revision += 1
        self.dirty = False
        self.written_progress = self.job_progress
        self.next_progress_write = now + _ZSV_PROGRESS_INTERVAL

    

    def lookup(self, dotted):
        value = self.renpy
        for part in dotted.split("."):
            value = getattr(value, part, None)
            if value is None:
                return None
        return value

    def bind(self):
        python = getattr(self.renpy, "python", None)
        store_dicts = getattr(python, "store_dicts", None)
        self.store_dicts = store_dicts if isinstance(store_dicts, dict) else {}
        self.store_names = dict((id(store), name) for name, store in self.store_dicts.items())
        module_type = getattr(python, "StoreModule", None)
        self.store_module_type = module_type if isinstance(module_type, type) else None
        set_types = [set]
        legacy_sets = _zsv_sys.modules.get("sets")
        base = getattr(legacy_sets, "BaseSet", None)
        if isinstance(base, type):
            set_types.append(base)
        self.set_types = tuple(set_types)
        engine_types = []
        for dotted in _ZSV_ENGINE_TYPES:
            value = self.lookup(dotted)
            if isinstance(value, type) and value not in engine_types:
                engine_types.append(value)
        self.engine_types = tuple(engine_types)
        self.revertable_types = {}
        for kind, name in (("list", "RevertableList"), ("dict", "RevertableDict"), ("set", "RevertableSet")):
            value = getattr(python, name, None)
            if isinstance(value, type):
                self.revertable_types[kind] = value
        self.revertable_classes = tuple(self.revertable_types.values())
        game = getattr(self.renpy, "game", None)
        self.control_types = tuple(item for item in getattr(game, "CONTROL_EXCEPTIONS", ())
                                   if isinstance(item, type))
        self.bound = True

    def prepare_engine_names(self, deadline):
        if self.engine_job is None:
            self.engine_job = self.job_engine_names()
        try:
            while _zsv_clock() < deadline:
                next(self.engine_job)
        except StopIteration:
            self.engine_job = None
        except Exception:
            self.engine_job = None
            if self.engine_names is None:
                self.engine_names = {}
            self.dirty = True

    def job_engine_names(self):
        pass
        names = {}
        base = set()
        for module_name in ("minstore", "defaultstore"):
            module = getattr(self.renpy, module_name, None)
            if module is not None:
                base.update(name for name in vars(module) if isinstance(name, (str, _zsv_text_type)))
        names["store"] = base
        script = self.lookup("game.script")
        nodes = getattr(script, "all_stmts", None)
        if not isinstance(nodes, list):
            namemap = getattr(script, "namemap", None)
            nodes = list(namemap.values()) if isinstance(namemap, dict) else []
        for index, node in enumerate(nodes):
            if index & 511 == 0:
                yield index
            filename = getattr(node, "filename", None)
            if not isinstance(filename, (str, _zsv_text_type)) or not self.is_engine_file(filename):
                continue
            node_type = type(node).__name__
            store = getattr(node, "store", None) or "store"
            if node_type in ("Define", "Default"):
                varname = getattr(node, "varname", None)
                if isinstance(varname, (str, _zsv_text_type)):
                    names.setdefault(store, set()).add(varname)
            elif node_type in ("Python", "EarlyPython"):
                source = getattr(getattr(node, "code", None), "source", None)
                if isinstance(source, (str, _zsv_text_type)):
                    names.setdefault(store, set()).update(self.top_level_names(source))
        self.engine_names = names
        self.dirty = True

    def top_level_names(self, source):
        names = set()
        base = None
        for line in source.splitlines():
            stripped = line.lstrip()
            if not stripped or stripped.startswith("#"):
                continue
            indent = len(line) - len(stripped)
            if base is None:
                base = indent
            if indent != base:
                continue
            match = _ZSV_DEFINITION.match(stripped)
            if match:
                names.add(match.group(1))
                continue
            match = _ZSV_ASSIGNMENT.match(stripped)
            if match:
                names.update(part.strip() for part in match.group(1).split(","))
                continue
            match = _ZSV_IMPORT.match(stripped)
            if match:
                for part in match.group(1).split(","):
                    words = part.split()
                    if words:
                        names.add(words[-1].split(".")[0])
        return names

    def is_engine_file(self, filename):
        path = filename.replace("\\", "/")
        return (path.startswith("renpy/") or "/renpy/" in path or path.startswith("common/"))

    def is_engine_store(self, name):
        if not name or name == "store":
            return False
        parts = name.split(".")[1:]
        return bool(parts) and (parts[0] in _ZSV_ENGINE_STORES
                                or any(part.startswith("_") for part in parts))

    def store_name_of(self, value):
        mapping = value.mapping if isinstance(value, _ZSVRoot) else None
        if mapping is None:
            try:
                mapping = vars(value)
            except TypeError:
                return None
        name = self.store_names.get(id(mapping))
        if name is None or self.store_dicts.get(name) is not mapping:
            self.store_names = dict((id(store), key) for key, store in self.store_dicts.items())
            name = self.store_names.get(id(mapping))
        return name

    def is_engine_value(self, value, kind):
        if kind == "namespace":
            return self.is_engine_store(self.store_name_of(value))
        if self.engine_types and isinstance(value, self.engine_types):
            return True
        if kind == "function":
            code = getattr(value, "__code__", None) or getattr(getattr(value, "__func__", None), "__code__", None)
            filename = getattr(code, "co_filename", None)
            return isinstance(filename, (str, _zsv_text_type)) and self.is_engine_file(filename)
        if kind == "class":
            module = getattr(value, "__module__", None)
            return isinstance(module, (str, _zsv_text_type)) and module.startswith("renpy")
        return False

    

    def kind(self, value):
        if value is None:
            return "none"
        if isinstance(value, bool):
            return "bool"
        if isinstance(value, _ZSP_INTEGER_TYPES):
            return "int"
        if isinstance(value, float):
            return "float"
        if isinstance(value, _zsv_text_type):
            return "str"
        if isinstance(value, bytes):
            return "str" if _ZSV_PY2 else "bytes"
        if isinstance(value, _ZSVRoot):
            return "namespace"
        if isinstance(value, tuple):
            return "tuple"
        if isinstance(value, list):
            return "list"
        if isinstance(value, dict):
            return "dict"
        if isinstance(value, frozenset):
            return "frozenset"
        if isinstance(value, self.set_types):
            return "set"
        if self.store_module_type is not None and type(value) is self.store_module_type:
            return "namespace"
        if isinstance(value, _zsv_types.ModuleType):
            return "module"
        if isinstance(value, _ZSV_CLASS_TYPES):
            return "class"
        if isinstance(value, _ZSV_FUNCTION_TYPES):
            return "function"
        try:
            if isinstance(vars(value), dict):
                return "object"
        except Exception:
            pass
        if self.slot_names(value):
            return "object"
        return "other"

    def type_name(self, value):
        if isinstance(value, _ZSVRoot):
            return u"store" if value.store is not None else u"module"
        try:
            cls = value.__class__
        except Exception:
            cls = type(value)
        return _zsv_text(getattr(cls, "__name__", None) or type(value).__name__, 200)

    def slot_names(self, value):
        names = []
        for cls in getattr(type(value), "__mro__", ()):
            try:
                slots = vars(cls).get("__slots__")
            except TypeError:
                continue
            if isinstance(slots, (str, _zsv_text_type)):
                slots = (slots,)
            try:
                for name in slots or ():
                    if (isinstance(name, (str, _zsv_text_type)) and not name.startswith("__")
                            and name not in names):
                        names.append(name)
            except TypeError:
                continue
            if len(names) > 256:
                break
        return names

    def attributes(self, value):
        pass
        rows = []
        try:
            mapping = vars(value)
        except TypeError:
            mapping = None
        if isinstance(mapping, dict):
            rows.extend((name, item) for name, item in list(mapping.items())
                        if isinstance(name, (str, _zsv_text_type)))
        for name in self.slot_names(value):
            if mapping is not None and name in mapping:
                continue
            try:
                rows.append((name, getattr(value, name)))
            except Exception:
                pass
        return rows

    def members(self, value, kind):
        pass
        if isinstance(value, _ZSVRoot):
            return value.mapping, value.target, value.store
        if kind == "namespace":
            mapping = vars(value)
            return mapping, value, mapping
        if kind == "object":
            try:
                mapping = vars(value)
            except TypeError:
                mapping = None
            return (mapping if isinstance(mapping, dict) else None), value, None
        return None, None, None

    def preview(self, value, limit=_ZSV_PREVIEW, depth=2):
        renderer = _ZSVPreview(self, limit)
        try:
            renderer.render(value, depth)
            return renderer.text()
        except Exception:
            return u"<%s>" % self.type_name(value)

    def literal(self, value):
        parts = []
        try:
            self.render_literal(value, parts, [_ZSV_MAX_TEXT], 0, set())
        except (_ZSVError, ValueError, RuntimeError, TypeError):
            return None
        return u"".join(parts)

    def render_literal(self, value, parts, budget, depth, active):
        if depth > 64:
            raise ValueError("deep")
        kind = self.kind(value)
        if kind in ("none", "bool"):
            text = u"None" if value is None else (u"True" if value else u"False")
        elif kind == "int":
            text = _zsv_int_text(value)
            if text.startswith(u"<"):
                raise ValueError("huge")
        elif kind == "float":
            if value != value or value in (float("inf"), float("-inf")):
                raise ValueError("float")
            text = _zsv_float_text(value)
        elif kind == "str":
            text = _zsv_quote(_zsv_text(value))
        elif kind == "bytes":
            text = _zsv_text(repr(value))
        elif kind in ("list", "tuple", "dict", "set", "frozenset"):
            if type(value) not in (list, tuple, dict, set, frozenset) + self.revertable_classes:
                raise ValueError("type")
            if id(value) in active:
                raise ValueError("cycle")
            if len(value) > _ZSV_SORT_LIMIT:
                raise ValueError("large")
            active.add(id(value))
            if kind == "set" and not value:
                parts.append(u"set()")
            elif kind == "frozenset" and not value:
                parts.append(u"frozenset()")
            else:
                opening, closing = {"list": (u"[", u"]"), "tuple": (u"(", u")"), "dict": (u"{", u"}"),
                                    "set": (u"{", u"}"), "frozenset": (u"frozenset({", u"})")}[kind]
                parts.append(opening)
                items = list(value.items()) if kind == "dict" else list(value)
                if kind in ("set", "frozenset", "dict"):
                    try:
                        items.sort(key=lambda item: _zsv_sort_key(item[0] if kind == "dict" else item))
                    except Exception:
                        pass
                for index, item in enumerate(items):
                    if index:
                        parts.append(u", ")
                    if kind == "dict":
                        self.render_literal(item[0], parts, budget, depth + 1, active)
                        parts.append(u": ")
                        self.render_literal(item[1], parts, budget, depth + 1, active)
                    else:
                        self.render_literal(item, parts, budget, depth + 1, active)
                if kind == "tuple" and len(items) == 1:
                    parts.append(u",")
                parts.append(closing)
            active.discard(id(value))
            return
        else:
            raise ValueError("type")
        budget[0] -= len(text)
        if budget[0] < 0:
            raise ValueError("large")
        parts.append(text)

    def revertable(self, value, depth=0):
        pass
        if depth > 100:
            return value
        cls = type(value)
        try:
            if cls is list:
                items = [self.revertable(item, depth + 1) for item in value]
                factory = self.revertable_types.get("list")
                return factory(items) if factory is not None else items
            if cls is dict:
                items = dict((key, self.revertable(item, depth + 1)) for key, item in value.items())
                factory = self.revertable_types.get("dict")
                return factory(items) if factory is not None else items
            if cls is set:
                factory = self.revertable_types.get("set")
                return factory(value) if factory is not None else value
            if cls is tuple:
                return tuple(self.revertable(item, depth + 1) for item in value)
        except Exception:
            pass
        return value

    

    def encode_key(self, key, depth=0):
        if key is None:
            return u"n:"
        if isinstance(key, bool):
            return u"b:1" if key else u"b:0"
        if isinstance(key, _ZSP_INTEGER_TYPES):
            text = _zsv_int_text(key)
            if not text.startswith(u"<"):
                return u"i:" + text
        elif isinstance(key, float):
            if key == key:
                return u"f:" + _zsv_float_text(key)
        elif isinstance(key, _zsv_text_type):
            if len(key) <= 4096 and not _ZSV_LONE_SURROGATE.search(key):
                return u"s:" + key
        elif isinstance(key, bytes):
            if _ZSV_PY2:
                try:
                    return u"s:" + key.decode("ascii")
                except UnicodeError:
                    pass
            if len(key) <= 2048:
                return u"y:" + _zsv_binascii.hexlify(key).decode("ascii")
        elif type(key) is tuple and depth < 4 and len(key) <= 16:
            items = [self.encode_key(item, depth + 1) for item in key]
            if not any(item.startswith(u"o:") for item in items):
                return u"t:" + _zsv_text(_zsv_json.dumps(items, ensure_ascii=True))
        return u"o:%d" % id(key)

    def decode_key(self, text, container):
        tag, rest = text[:2], text[2:]
        try:
            if tag == u"n:":
                return None
            if tag == u"b:":
                return rest == u"1"
            if tag == u"i:":
                return int(rest)
            if tag == u"f:":
                return float(rest)
            if tag == u"s:":
                return rest
            if tag == u"y:":
                return _zsv_binascii.unhexlify(rest.encode("ascii"))
            if tag == u"t:":
                items = _zsv_json.loads(rest)
                if isinstance(items, list):
                    return tuple(self.decode_key(item, None) for item in items)
            if tag == u"o:" and container is not None:
                identity = int(rest)
                for key in container:
                    if id(key) == identity:
                        return key
        except _ZSVError:
            raise
        except Exception:
            pass
        raise _ZSVError("not_found", "The key no longer exists.")

    def native_name(self, name):
        if _ZSV_PY2:
            try:
                return name.encode("ascii")
            except UnicodeError:
                pass
        return name

    def namespace_label(self, namespace):
        if namespace is None:
            return u"?"
        if namespace == "store":
            return u"store"
        if namespace.startswith("store."):
            return _zsv_text(namespace[6:])
        return {"persistent": u"persistent", "config": u"config",
                "preferences": u"_preferences"}.get(namespace, _zsv_text(namespace))

    def label(self, namespace, components):
        text = u"" if namespace == "store" else self.namespace_label(namespace)
        for component in components:
            tag, rest = component[:1], component[2:]
            if tag == u"a":
                text = rest if not text else text + u"." + rest
            elif tag == u"i":
                text += u"[" + rest + u"]"
            elif tag == u"k":
                text += u"[" + _zsv_key_label(rest) + u"]"
            elif tag == u"m":
                text += u"{" + _zsv_key_label(rest) + u"}"
            if len(text) > _ZSV_MAX_LABEL:
                return text[:_ZSV_MAX_LABEL - 1] + u"\u2026"
        return text

    def component_name(self, component):
        tag, rest = component[:1], component[2:]
        if tag == u"a":
            return rest
        if tag == u"i":
            return u"[" + rest + u"]"
        if tag == u"k":
            return u"[" + _zsv_key_label(rest) + u"]"
        return _zsv_key_label(rest)

    def path(self, request, key="path"):
        value = request.get(key)
        if not isinstance(value, dict):
            raise _ZSVError("invalid_request", "A variable path is required.")
        namespace = value.get("namespace")
        components = value.get("components", [])
        if not isinstance(namespace, _zsv_text_type) or not isinstance(components, list):
            raise _ZSVError("invalid_path", "The variable path is malformed.")
        if len(components) > _ZSV_MAX_COMPONENTS:
            raise _ZSVError("invalid_path", "The variable path is too deep.")
        for component in components:
            _zsv_split(component)
        return namespace, tuple(components)

    def config_target(self):
        config = getattr(self.renpy, "config", None)
        proxy = (self.store_dicts.get("store") or {}).get("config")
        if proxy is not None and type(proxy).__name__ == "_Config":
            return proxy
        return config

    def namespace_root(self, namespace):
        game = getattr(self.renpy, "game", None)
        if namespace == "persistent":
            value = getattr(game, "persistent", None)
        elif namespace == "preferences":
            value = getattr(game, "preferences", None)
        elif namespace == "config":
            config = getattr(self.renpy, "config", None)
            value = None if config is None else _ZSVRoot(namespace, vars(config), self.config_target(), None)
        else:
            store = self.store_dicts.get(namespace) if namespace.startswith("store") else None
            value = None if store is None else _ZSVRoot(namespace, store, None, store)
        if value is None:
            raise _ZSVError("not_found", "The namespace is not available.")
        return value

    def resolve(self, namespace, components):
        value = self.namespace_root(namespace)
        for component in components:
            value = self.child(value, component)
        return value

    def child(self, parent, component):
        tag, text = _zsv_split(component)
        kind = self.kind(parent)
        if tag == u"a":
            mapping, target, store = self.members(parent, kind)
            if mapping is not None and text in mapping:
                return mapping[text]
            if kind == "object" and text in self.slot_names(parent):
                try:
                    return getattr(parent, self.native_name(text))
                except AttributeError:
                    pass
        elif tag == u"i":
            if kind in ("list", "tuple"):
                index = int(text)
                if 0 <= index < len(parent):
                    return parent[index]
        elif tag == u"k":
            if kind == "dict":
                key = self.decode_key(text, parent)
                if key in parent:
                    return parent[key]
        elif tag == u"m":
            if kind in ("set", "frozenset"):
                key = self.decode_key(text, parent)
                if key in parent:
                    return key
        raise _ZSVError("not_found", "The variable no longer exists.")

    

    def filter_options(self, raw):
        raw = raw if isinstance(raw, dict) else {}
        search = raw.get("search")
        search = search.strip().lower()[:256] if isinstance(search, _zsv_text_type) else u""
        return {"scope": "all" if raw.get("scope") == "all" else "changed",
                "show_internal": raw.get("show_internal") is True,
                "show_code": raw.get("show_code") is True,
                "show_engine": raw.get("show_engine") is True,
                "search": search}

    def change_test(self, store):
        ever = getattr(store, "ever_been_changed", None)
        if not isinstance(ever, (set, frozenset)):
            ever = frozenset()
        old = getattr(store, "old", None)
        try:
            if not isinstance(old, dict):
                old = old.as_dict() if callable(getattr(old, "as_dict", None)) else None
        except Exception:
            old = None

        def test(name, value):
            if name in ever:
                return True
            if self.kind(value) == "namespace":
                try:
                    return bool(getattr(vars(value), "ever_been_changed", None))
                except TypeError:
                    return False
            
            return old is not None and old.get(name, _ZSV_MISSING) is not value
        return test

    def visible_names(self, namespace, parent, kind, options):
        mapping, target, store = self.members(parent, kind)
        if kind == "object":
            items = self.attributes(parent)
        else:
            items = [(name, value) for name, value in list(mapping.items())
                     if isinstance(name, (str, _zsv_text_type))] if mapping is not None else []
        changed = self.change_test(store) if store is not None else None
        engine = frozenset()
        if store is not None and not options["show_engine"]:
            engine = (self.engine_names or {}).get(self.store_name_of(parent), frozenset())
        rows = []
        for name, value in items:
            if name.startswith("__"):
                continue
            if not options["show_internal"] and name.startswith("_"):
                continue
            is_changed = changed(name, value) if changed is not None else None
            if options["scope"] == "changed" and changed is not None and not is_changed:
                continue
            value_kind = self.kind(value)
            if not options["show_code"] and value_kind in _ZSV_CODE:
                continue
            if store is not None and not options["show_engine"] and (
                    name in engine or self.is_engine_value(value, value_kind)):
                continue
            if options["search"] and options["search"] not in _zsv_text(name).lower():
                continue
            rows.append((name, value, is_changed))
        rows.sort(key=lambda row: (_zsv_text(row[0]).lower(), _zsv_text(row[0])))
        return rows

    def page(self, namespace, parent, kind, options, offset, limit):
        pass
        if kind in ("list", "tuple"):
            total = len(parent)
            rows = [(u"i:%d" % index, u"[%d]" % index, parent[index], None)
                    for index in range(offset, min(total, offset + limit))]
            return rows, total, False
        if kind in ("dict", "set", "frozenset"):
            size = len(parent)
            if size <= _ZSV_SORT_LIMIT:
                keys = list(parent.keys()) if kind == "dict" else list(parent)
                encoded = [(self.encode_key(key), key) for key in keys]
                if options["search"]:
                    encoded = [item for item in encoded
                               if options["search"] in _zsv_key_label(item[0]).lower()]
                try:
                    encoded.sort(key=lambda item: _zsv_sort_key(item[1]))
                except Exception:
                    pass
                total = len(encoded)
                window = encoded[offset:offset + limit]
                unsorted = False
            else:
                keys = list(_zsv_itertools.islice(iter(parent), offset, offset + limit))
                window = [(self.encode_key(key), key) for key in keys]
                total = size
                unsorted = True
            if kind == "dict":
                rows = [(u"k:" + text, u"[" + _zsv_key_label(text) + u"]", parent[key], None)
                        for text, key in window]
            else:
                rows = [(u"m:" + text, _zsv_key_label(text), key, None) for text, key in window]
            return rows, total, unsorted
        names = self.visible_names(namespace, parent, kind, options)
        rows = [(u"a:" + _zsv_text(name), _zsv_text(name), value, changed)
                for name, value, changed in names[offset:offset + limit]]
        return rows, len(names), False

    def size_of(self, value, kind):
        try:
            if kind in ("list", "tuple", "dict", "set", "frozenset"):
                return len(value)
            if kind == "namespace":
                return len(self.members(value, kind)[0])
            if kind == "object":
                return len(self.attributes(value))
        except Exception:
            pass
        return None

    def add_mode(self, namespace, components, kind):
        if kind in ("namespace", "object"):
            return None if namespace in _ZSV_ADVANCED and not components else "name"
        if kind == "dict":
            return "key"
        if kind in ("list", "tuple", "set", "frozenset"):
            return "append"
        return None

    def describe(self, namespace, components, value, name=None, changed=None):
        kind = self.kind(value)
        entry = {"path": {"namespace": namespace, "components": list(components)},
                 "name": _zsv_text(name) if name is not None else (
                     self.component_name(components[-1]) if components else self.namespace_label(namespace)),
                 "label": self.label(namespace, components) or self.namespace_label(namespace),
                 "kind": kind, "type": self.type_name(value), "preview": self.preview(value)}
        if changed is not None:
            entry["changed"] = bool(changed)
        if kind in _ZSV_CONTAINERS:
            entry["size"] = self.size_of(value, kind)
            entry["add"] = self.add_mode(namespace, components, kind)
        entry["settable"] = bool(components)
        entry["deletable"] = bool(components) and not (namespace in _ZSV_ADVANCED and len(components) == 1)
        return entry

    

    def compile_source(self, source, mode):
        compiler = self.lookup("python.py_compile")
        code = getattr(compiler, "__code__", None)
        if mode == "eval":
            source = source.strip()
        if not callable(compiler):
            return compile(source, "<console>", mode)
        options = {}
        names = code.co_varnames[:code.co_argcount] if code is not None else ()
        if "filename" in names:
            options["filename"] = "<console>"
        if "cache" in names:
            
            options["cache"] = False
        return compiler(source, mode, **options)

    def store_globals(self, namespace):
        if not isinstance(namespace, _zsv_text_type) or namespace not in self.store_dicts:
            namespace = "store"
        store = self.store_dicts.get(namespace)
        if store is None:
            raise _ZSVError("not_found", "The store is not available.")
        return namespace, store

    def evaluate(self, source, namespace):
        namespace, store = self.store_globals(namespace)
        code = self.compile_source(source, "eval")
        evaluator = self.lookup("python.py_eval_bytecode")
        if callable(evaluator):
            return evaluator(code, globals=store)
        return eval(code, store)

    def build_scalar(self, spec, existing):
        kind = spec.get("type")
        raw = spec.get("value")
        if kind == "bool":
            if isinstance(raw, bool):
                return raw
        elif kind == "int":
            if isinstance(raw, _ZSP_INTEGER_TYPES) and not isinstance(raw, bool):
                return raw
            if isinstance(raw, _zsv_text_type):
                text = raw.strip().replace(u"_", u"")
                try:
                    return int(text)
                except ValueError:
                    try:
                        return int(text, 0)
                    except ValueError:
                        pass
                raise _ZSVError("invalid_value", "Enter a whole number.")
        elif kind == "float":
            if isinstance(raw, (float,) + _ZSP_INTEGER_TYPES) and not isinstance(raw, bool):
                return float(raw)
            if isinstance(raw, _zsv_text_type):
                try:
                    return float(raw.strip())
                except ValueError:
                    raise _ZSVError("invalid_value", "Enter a number.")
        elif kind == "str":
            if isinstance(raw, _zsv_text_type):
                if _ZSV_PY2 and isinstance(existing, bytes):
                    
                    try:
                        return raw.encode("ascii")
                    except UnicodeError:
                        pass
                return raw
        raise _ZSVError("invalid_value", "The value is not valid for its type.")

    def build_value(self, spec, existing, namespace):
        if not isinstance(spec, dict):
            raise _ZSVError("invalid_request", "A value is required.")
        kind = spec.get("type")
        raw = spec.get("value")
        if kind == "none":
            return None
        if kind in ("bool", "int", "float", "str"):
            return self.build_scalar(spec, existing)
        if kind in ("literal", "expression"):
            if not isinstance(raw, _zsv_text_type) or not raw.strip():
                raise _ZSVError("invalid_value", "Enter a value.")
            if kind == "literal":
                return self.revertable(_zsv_parse_literal(raw))
            return self.evaluate(raw, namespace)
        raise _ZSVError("invalid_value", "The value type is not supported.")

    def rebuild(self, original, kind, items):
        cls = type(original)
        if kind == "tuple":
            if cls is tuple:
                return tuple(items)
            make = getattr(cls, "_make", None)
            if callable(make):
                return make(items)
        elif cls is frozenset:
            return frozenset(items)
        try:
            return cls(items)
        except Exception:
            raise _ZSVError("not_supported", "This %s cannot be rebuilt." % self.type_name(original))

    def assign(self, namespace, components, value):
        pass
        if not components:
            raise _ZSVError("not_supported", "A namespace cannot be replaced.")
        parent_components, component = components[:-1], components[-1]
        parent = self.resolve(namespace, parent_components)
        kind = self.kind(parent)
        tag, text = _zsv_split(component)
        if tag == u"a" and kind in ("namespace", "object"):
            mapping, target, store = self.members(parent, kind)
            name = self.native_name(text)
            if target is None:
                mapping[name] = value
            else:
                setattr(target, name, value)
            return components
        if tag == u"i" and kind in ("list", "tuple"):
            index = int(text)
            if not 0 <= index < len(parent):
                raise _ZSVError("not_found", "The element no longer exists.")
            if kind == "list":
                parent[index] = value
            else:
                items = list(parent)
                items[index] = value
                self.assign(namespace, parent_components, self.rebuild(parent, kind, items))
            return components
        if tag == u"k" and kind == "dict":
            key = self.decode_key(text, parent)
            if key not in parent:
                raise _ZSVError("not_found", "The key no longer exists.")
            parent[key] = value
            return components
        if tag == u"m" and kind in ("set", "frozenset"):
            key = self.decode_key(text, parent)
            if key not in parent:
                raise _ZSVError("not_found", "The member no longer exists.")
            self.hashable(value)
            if kind == "set":
                parent.remove(key)
                parent.add(value)
            else:
                items = [item for item in parent if item != key] + [value]
                self.assign(namespace, parent_components, self.rebuild(parent, kind, items))
            return parent_components + (u"m:" + self.encode_key(value),)
        raise _ZSVError("not_supported", "This value cannot be changed here.")

    def hashable(self, value):
        try:
            hash(value)
        except TypeError:
            raise _ZSVError("invalid_value", "A %s cannot be a key or set member." % self.type_name(value))

    def remove(self, namespace, components):
        if not components:
            raise _ZSVError("not_supported", "A namespace cannot be deleted.")
        parent_components, component = components[:-1], components[-1]
        if namespace in _ZSV_ADVANCED and not parent_components:
            raise _ZSVError("not_supported", "Engine settings cannot be deleted.")
        parent = self.resolve(namespace, parent_components)
        kind = self.kind(parent)
        tag, text = _zsv_split(component)
        self.child(parent, component)
        if tag == u"a" and kind in ("namespace", "object"):
            mapping, target, store = self.members(parent, kind)
            if target is None:
                del mapping[text]
            else:
                delattr(target, self.native_name(text))
        elif tag == u"i" and kind == "list":
            del parent[int(text)]
        elif tag == u"i" and kind == "tuple":
            items = list(parent)
            del items[int(text)]
            self.assign(namespace, parent_components, self.rebuild(parent, kind, items))
        elif tag == u"k" and kind == "dict":
            del parent[self.decode_key(text, parent)]
        elif tag == u"m" and kind == "set":
            parent.remove(self.decode_key(text, parent))
        elif tag == u"m" and kind == "frozenset":
            key = self.decode_key(text, parent)
            self.assign(namespace, parent_components,
                        self.rebuild(parent, kind, [item for item in parent if item != key]))
        else:
            raise _ZSVError("not_supported", "This value cannot be deleted here.")

    def after_write(self, namespace):
        exports = getattr(self.renpy, "exports", None)
        if namespace == "persistent":
            try:
                save = getattr(exports, "save_persistent", None)
                if callable(save):
                    save()
                else:
                    update = self.lookup("persistent.update")
                    if callable(update):
                        update(True)
            except Exception:
                pass
        try:
            restart = getattr(exports, "restart_interaction", None)
            if callable(restart):
                restart()
        except Exception:
            pass

    

    def op_info(self, request):
        namespaces = []
        for name in sorted(self.store_dicts, key=lambda item: (item != "store", _zsv_text(item).lower())):
            store = self.store_dicts[name]
            try:
                constant = bool(store.get("_constant", False))
            except Exception:
                constant = False
            namespaces.append({"id": _zsv_text(name), "label": self.namespace_label(name),
                               "kind": "store", "engine": self.is_engine_store(name),
                               "advanced": False, "constant": constant, "size": len(store)})
        game = getattr(self.renpy, "game", None)
        if getattr(game, "persistent", None) is not None:
            namespaces.append({"id": u"persistent", "label": u"persistent", "kind": "persistent",
                               "engine": False, "advanced": False, "constant": False,
                               "size": self.size_of(game.persistent, "object")})
        if getattr(self.renpy, "config", None) is not None:
            namespaces.append({"id": u"config", "label": u"config", "kind": "config",
                               "engine": True, "advanced": True, "constant": False,
                               "size": len(vars(self.renpy.config))})
        if getattr(game, "preferences", None) is not None:
            namespaces.append({"id": u"preferences", "label": u"_preferences", "kind": "preferences",
                               "engine": True, "advanced": True, "constant": False,
                               "size": self.size_of(game.preferences, "object")})
        version = getattr(self.renpy, "version_only", None) or getattr(self.renpy, "version", u"")
        return {"protocol": _ZSV_PROTOCOL, "renpy": _zsv_text(version, 200),
                "python": u"%d.%d.%d" % tuple(_zsv_sys.version_info[:3]),
                "namespaces": namespaces, "context": self.context_flags(),
                "limits": {"page": _ZSV_MAX_PAGE, "watch": _ZSV_MAX_WATCH,
                           "scan_results": _ZSV_SCAN_RESULTS, "scan_candidates": _ZSV_SCAN_CANDIDATES}}

    def bounded_int(self, value, default, lower, upper):
        if not isinstance(value, _ZSP_INTEGER_TYPES) or isinstance(value, bool):
            return default
        return max(lower, min(upper, int(value)))

    def op_list(self, request):
        namespace, components = self.path(request)
        offset = self.bounded_int(request.get("offset"), 0, 0, 1 << 40)
        limit = self.bounded_int(request.get("limit"), 200, 1, _ZSV_MAX_PAGE)
        options = self.filter_options(request.get("filter"))
        parent = self.resolve(namespace, components)
        kind = self.kind(parent)
        if kind not in _ZSV_CONTAINERS:
            raise _ZSVError("not_container", "This value has no members.")
        rows, total, unsorted = self.page(namespace, parent, kind, options, offset, limit)
        entries = [self.describe(namespace, components + (component,), value, name, changed)
                   for component, name, value, changed in rows]
        return {"container": self.describe(namespace, components, parent), "entries": entries,
                "total": total, "offset": offset, "unsorted": unsorted}

    def op_get(self, request):
        namespace, components = self.path(request)
        value = self.resolve(namespace, components)
        entry = self.describe(namespace, components, value)
        result = {"entry": entry, "detail": self.preview(value, _ZSV_DETAIL, 4),
                  "literal": self.literal(value)}
        if entry["kind"] == "str":
            text = _zsv_text(value)
            result["text"] = text[:_ZSV_MAX_TEXT]
            result["text_truncated"] = len(text) > _ZSV_MAX_TEXT
        return result

    def written(self, namespace, components):
        self.after_write(namespace)
        return {"entry": self.describe(namespace, components, self.resolve(namespace, components))}

    def op_set(self, request):
        namespace, components = self.path(request)
        existing = self.resolve(namespace, components)
        value = self.build_value(request.get("value"), existing, namespace)
        return self.written(namespace, self.assign(namespace, components, value))

    def op_increment(self, request):
        namespace, components = self.path(request)
        existing = self.resolve(namespace, components)
        kind = self.kind(existing)
        if kind not in ("int", "float"):
            raise _ZSVError("not_number", "Only numbers can be stepped.")
        delta = request.get("delta")
        if isinstance(delta, bool) or not isinstance(delta, _ZSP_INTEGER_TYPES + (float, _zsv_text_type)):
            raise _ZSVError("invalid_value", "The step is not a number.")
        if isinstance(delta, _zsv_text_type):
            text = delta.strip().replace(u"_", u"")
            try:
                delta = int(text)
            except ValueError:
                try:
                    delta = float(text)
                except ValueError:
                    raise _ZSVError("invalid_value", "The step is not a number.")
        
        if kind == "int" and isinstance(delta, float):
            if not delta.is_integer():
                raise _ZSVError("invalid_value", "Step a whole number by a whole number.")
            delta = int(delta)
        value = existing + delta
        if kind == "float":
            value = float(value)
        return self.written(namespace, self.assign(namespace, components, value))

    def op_delete(self, request):
        namespace, components = self.path(request)
        self.remove(namespace, components)
        self.after_write(namespace)
        return {}

    def op_add(self, request):
        namespace, components = self.path(request)
        parent = self.resolve(namespace, components)
        kind = self.kind(parent)
        value = self.build_value(request.get("value"), _ZSV_MISSING, namespace)
        if kind in ("namespace", "object"):
            if self.add_mode(namespace, components, kind) is None:
                raise _ZSVError("not_supported", "Engine settings cannot be added.")
            name = request.get("name")
            if not isinstance(name, _zsv_text_type) or not _ZSV_IDENTIFIER.match(name):
                raise _ZSVError("invalid_name", "Enter a Python identifier.")
            mapping, target, store = self.members(parent, kind)
            if (mapping is not None and name in mapping) or name in self.slot_names(parent):
                raise _ZSVError("exists", "A variable with this name already exists.")
            if target is None:
                mapping[self.native_name(name)] = value
            else:
                setattr(target, self.native_name(name), value)
            added = components + (u"a:" + name,)
        elif kind == "dict":
            key = self.build_value(request.get("key"), _ZSV_MISSING, namespace)
            self.hashable(key)
            if key in parent:
                raise _ZSVError("exists", "The key already exists.")
            parent[key] = value
            added = components + (u"k:" + self.encode_key(key),)
        elif kind == "list":
            index = request.get("index")
            if isinstance(index, _ZSP_INTEGER_TYPES) and not isinstance(index, bool):
                index = max(0, min(len(parent), int(index)))
                parent.insert(index, value)
            else:
                index = len(parent)
                parent.append(value)
            added = components + (u"i:%d" % index,)
        elif kind == "set":
            self.hashable(value)
            if value in parent:
                raise _ZSVError("exists", "The set already contains this value.")
            parent.add(value)
            added = components + (u"m:" + self.encode_key(value),)
        elif kind in ("tuple", "frozenset"):
            if kind == "frozenset":
                self.hashable(value)
                if value in parent:
                    raise _ZSVError("exists", "The set already contains this value.")
            rebuilt = self.rebuild(parent, kind, list(parent) + [value])
            self.assign(namespace, components, rebuilt)
            added = components + ((u"i:%d" % (len(rebuilt) - 1)) if kind == "tuple"
                                  else u"m:" + self.encode_key(value),)
        else:
            raise _ZSVError("not_container", "This value has no members.")
        return self.written(namespace, added)

    def op_watch(self, request):
        paths = request.get("paths")
        if not isinstance(paths, list):
            raise _ZSVError("invalid_request", "Watch paths are required.")
        entries = []
        for raw in paths[:_ZSV_MAX_WATCH]:
            try:
                namespace, components = self.path({"path": raw})
                entries.append(self.describe(namespace, components, self.resolve(namespace, components)))
            except Exception as error:
                message = error.message if isinstance(error, _ZSVError) else _zsv_text(error, 500)
                entries.append({"path": raw if isinstance(raw, dict) else None, "missing": True,
                                "message": _zsv_text(message, 500)})
        return {"entries": entries}

    def op_eval(self, request):
        source = request.get("code")
        mode = request.get("mode", "auto")
        if not isinstance(source, _zsv_text_type) or not source.strip():
            raise _ZSVError("invalid_request", "Enter Python code.")
        if len(source) > _ZSV_MAX_TEXT:
            raise _ZSVError("invalid_request", "The code is too long.")
        namespace, store = self.store_globals(request.get("namespace", "store"))
        evaluated = mode in ("auto", "eval")
        try:
            if evaluated:
                try:
                    code = self.compile_source(source, "eval")
                except SyntaxError:
                    if mode == "eval":
                        raise
                    evaluated = False
            if not evaluated:
                code = self.compile_source(source, "exec")
        except SyntaxError as error:
            raise _ZSVError("syntax", _zsv_text(error, 2000), traceback=_zsv_traceback_text())
        output = _ZSVOutput()
        saved = _zsv_sys.stdout, _zsv_sys.stderr
        result = {"mode": "eval" if evaluated else "exec"}
        _zsv_sys.stdout = _zsv_sys.stderr = output
        try:
            if evaluated:
                evaluator = self.lookup("python.py_eval_bytecode")
                value = evaluator(code, globals=store) if callable(evaluator) else eval(code, store)
                result["value"] = {"kind": self.kind(value), "type": self.type_name(value),
                                   "preview": self.preview(value, _ZSV_DETAIL, 4)}
            else:
                executor = self.lookup("python.py_exec_bytecode")
                if callable(executor):
                    executor(code, globals=store, store=namespace)
                else:
                    exec(code, store)
        except self.control_types as error:
            
            self.pending_control = error
            result["control"] = _zsv_text(type(error).__name__)
        except Exception as error:
            payload = self.exception_payload(error)
            payload["output"] = output.text()
            raise _ZSVError("exception", payload["message"], exception=payload["exception"],
                            traceback=payload["traceback"], output=payload["output"])
        finally:
            _zsv_sys.stdout, _zsv_sys.stderr = saved
            self.after_write(None)
        result["output"] = output.text()
        result["output_truncated"] = output.truncated
        return result

    def op_scan_discard(self, request):
        identifier = request.get("scan")
        if isinstance(identifier, _zsv_text_type):
            self.scans.pop(identifier, None)
        return {}

    def _fallback_relativize_path(self, value):
        text = _zsv_text(value, 1024) if value is not None else None
        if not text:
            return text
        config = getattr(self.renpy, "config", None)
        roots = []
        for raw, token in (
            (getattr(config, "gamedir", None), u"<game>/game"),
            (getattr(config, "basedir", None), u"<game>"),
            (getattr(config, "savedir", None), u"<save>"),
            (globals().get("_SESSION_LOG_ROOT"), u"<cache>"),
        ):
            if raw:
                norm = _zsv_text(raw, 1024).rstrip("/\\")
                if norm:
                    roots.append((len(norm), norm, token))
        roots.sort(key=lambda item: item[0], reverse=True)
        out = text
        for _length, root, token in roots:
            if root in out:
                out = out.replace(root, token)
        out = _zsv_re.sub(
            r"(?:/Users/[^/\s\"']+|/var/mobile/Containers/Data/Application/[^/\s\"']+|"
            r"/private/var/mobile/Containers/Data/Application/[^/\s\"']+|"
            r"/data/user/\d+/[^/\s\"']+|/storage/emulated/\d+|"
            r"[A-Za-z]:\\Users\\[^\\\s\"']+)",
            u"<host>",
            out,
        )
        return out

    def _fallback_machine_state_snapshot(self):
        vi = tuple(_zsv_sys.version_info[:3])
        py_abi = u"cp%d%d" % (vi[0], vi[1])
        renpy = self.renpy
        config = getattr(renpy, "config", None)
        game = getattr(renpy, "game", None)
        store = getattr(renpy, "store", None)
        display = getattr(renpy, "display", None)
        version = getattr(renpy, "version_only", None) or getattr(renpy, "version", None)
        recent = list(globals().get("_zs_recent_interactions") or ())[-32:]
        recent_ops = []
        for item in recent[-64:]:
            if isinstance(item, dict):
                recent_ops.append({
                    "script": self._fallback_relativize_path(item.get("file")) or u"",
                    "pc": 0,
                    "line": int(item.get("line", 0) or 0),
                    "op": _zsv_text(item.get("interact_type") or u"interact", 64),
                })
        contexts_out = []
        call_stack = []
        active_script = None
        active_label = None
        active_line = 0
        wait_state = None
        layer_tags = {}
        active_layers = 0
        try:
            contexts = getattr(game, "contexts", None) or ()
            for ctx in list(contexts)[-16:]:
                next_node = getattr(ctx, "next_node", None)
                next_file = self._fallback_relativize_path(getattr(next_node, "filename", None)) if next_node is not None else None
                next_line = int(getattr(next_node, "linenumber", 0) or 0) if next_node is not None else 0
                rstack = getattr(ctx, "return_stack", None) or ()
                rstack_out = [self._fallback_relativize_path(item) for item in list(rstack)[-16:]]
                itype = _zsv_text(getattr(ctx, "interact_type", None), 64) if getattr(ctx, "interact_type", None) is not None else None
                contexts_out.append({
                    "current": self._fallback_relativize_path(getattr(ctx, "current", None)),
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
                    call_stack.append({"script": active_script or u"", "label": active_label or u"", "pc": 0, "line": active_line})
                for ret_item in reversed(top["returnStack"]):
                    if len(call_stack) >= 32:
                        break
                    call_stack.append({"script": u"", "label": ret_item or u"", "pc": 0, "line": 0})
            if contexts:
                scene_lists = getattr(contexts[-1], "scene_lists", None)
                layers = getattr(scene_lists, "layers", None)
                if isinstance(layers, dict):
                    for lname, entries in list(layers.items())[:16]:
                        tags = []
                        if isinstance(entries, (list, tuple)):
                            for entry in entries[:32]:
                                tag = getattr(entry, "tag", None)
                                if tag:
                                    tags.append(_zsv_text(tag, 64))
                                else:
                                    disp = getattr(entry, "displayable", None)
                                    if disp is not None:
                                        tags.append(_zsv_text(type(disp).__name__, 64))
                        if tags:
                            active_layers += 1
                        layer_tags[_zsv_text(lname, 64)] = tags
        except Exception:
            pass
        flag_count = 0
        non_zero_flag_count = 0
        numeric_var_count = 0
        string_var_count = 0
        store_count = 0
        persistent_count = 0
        try:
            for obj_name, obj in (("store", store), ("persistent", getattr(game, "persistent", None))):
                odict = getattr(obj, "__dict__", None) if obj is not None else None
                if not isinstance(odict, dict):
                    continue
                if obj_name == "store":
                    store_count = len(odict)
                else:
                    persistent_count = len(odict)
                for k, v in list(odict.items()):
                    if isinstance(k, (str, bytes)) and k.startswith("_"):
                        continue
                    if isinstance(v, bool):
                        flag_count += 1
                        if v:
                            non_zero_flag_count += 1
                    elif isinstance(v, (int, float)):
                        numeric_var_count += 1
                    elif isinstance(v, (str, bytes)) or type(v).__name__ == "unicode":
                        string_var_count += 1
        except Exception:
            pass
        im_cache = {"totalSize": 0, "limit": 0, "entries": 0}
        try:
            cache = getattr(getattr(display, "im", None), "cache", None)
            if cache is not None:
                im_cache["totalSize"] = int(getattr(cache, "total_cache_size", 0) or 0)
                im_cache["limit"] = int(getattr(cache, "cache_limit", 0) or 0)
                entries = getattr(cache, "cache", None)
                if isinstance(entries, dict):
                    im_cache["entries"] = len(entries)
        except Exception:
            pass
        mounted_archives = []
        try:
            loader = getattr(renpy, "loader", None)
            seen_arcs = set()
            for entry in (getattr(loader, "arc_files", None) or ()):
                if isinstance(entry, (list, tuple)) and len(entry) >= 3:
                    bname = _zsv_os.path.basename(_zsv_text(entry[2], 256))
                    if bname and bname not in seen_arcs:
                        seen_arcs.add(bname)
                        mounted_archives.append(bname)
            if not mounted_archives:
                for entry in (getattr(loader, "archives", None) or ()):
                    raw = entry[0] if isinstance(entry, (list, tuple)) and entry else entry
                    bname = _zsv_os.path.basename(_zsv_text(raw, 256))
                    if bname and bname not in seen_arcs:
                        seen_arcs.add(bname)
                        mounted_archives.append(bname)
        except Exception:
            pass
        applied_patches = []
        try:
            patch_state = globals().get("_ZSGP_STATE")
            if isinstance(patch_state, dict) and isinstance(patch_state.get("applied"), (list, tuple)):
                applied_patches = [_zsv_text(pid, 128) for pid in patch_state["applied"][:64]]
        except Exception:
            pass
        rollback_depth = 0
        try:
            log_list = getattr(getattr(game, "log", None), "log", None)
            if isinstance(log_list, (list, tuple)):
                rollback_depth = len(log_list)
        except Exception:
            pass
        return {
            "schema": u"zscripter.engine_state.v1",
            "engineId": u"renpy",
            "engineVariant": py_abi,
            "engineVersion": _zsv_text(version, 64) if version is not None else None,
            "abiVersion": u"0x00010012",
            "capture": {
                "status": u"ok",
                "timestampMs": int(_zsp_time.time() * 1000),
                "safepoint": u"mailbox",
                "truncated": False,
            },
            "execution": {
                "phase": u"waiting" if wait_state else u"running",
                "frameCount": 0,
                "stepCount": len(recent),
                "activeScript": active_script,
                "activeLabel": active_label,
                "programCounter": 0,
                "lineNumber": active_line,
                "waitState": wait_state,
                "callStack": call_stack[:32],
                "recentOps": recent_ops[:64],
            },
            "data": {
                "redactionPolicy": u"safe_primitives_only",
                "flagCount": flag_count,
                "nonZeroFlagCount": non_zero_flag_count,
                "numericVarCount": numeric_var_count,
                "stringVarCount": string_var_count,
                "bankDigests": {},
                "sampleSwitches": {},
                "sampleNumbers": {},
            },
            "media": {
                "logicalWidth": int(getattr(config, "screen_width", 0) or 0),
                "logicalHeight": int(getattr(config, "screen_height", 0) or 0),
                "renderer": u"unknown",
                "activeLayers": active_layers,
                "loadedTextures": im_cache["entries"],
                "audioVoicesLoaded": 0,
                "audioVoicesPlaying": 0,
                "moviePlaying": False,
                "choiceCount": 0,
            },
            "io": {
                "mountedArchives": mounted_archives[:64],
                "encoding": u"utf-8",
                "compatibilityProfile": None,
                "missingResources": [],
            },
            "faultContext": {
                "lastErrorCode": None,
                "lastErrorMessage": None,
                "unimplementedOps": {},
                "recentLogs": [],
            },
            "engineSpecific": {
                "pythonVersion": u"%d.%d.%d" % vi,
                "safeMode": False,
                "contexts": contexts_out,
                "recentInteractions": recent,
                "activeScreens": [],
                "layerTags": layer_tags,
                "appliedGamePatches": applied_patches,
                "audioChannels": {},
                "imCache": im_cache,
                "rollbackDepth": rollback_depth,
                "storeCounts": {
                    "store": store_count,
                    "persistent": persistent_count,
                    "namedStores": sorted([_zsv_text(n, 96) for n in self.store_dicts])[:64],
                },
                "exception": None,
            },
        }

    def op_snapshot(self, request):
        del request
        builder = globals().get("_zs_build_machine_state_snapshot")
        if callable(builder):
            try:
                payload = builder(self.renpy, safepoint="mailbox")
            except Exception:
                payload = self._fallback_machine_state_snapshot()
        else:
            payload = self._fallback_machine_state_snapshot()
        try:
            encoded = _zsv_encode(payload)
            if len(encoded) > 65536 and isinstance(payload, dict):
                capture = payload.get("capture")
                if isinstance(capture, dict):
                    capture["truncated"] = True
                es = payload.get("engineSpecific")
                if isinstance(es, dict):
                    if isinstance(es.get("recentInteractions"), list):
                        es["recentInteractions"] = es["recentInteractions"][-8:]
                    if isinstance(es.get("contexts"), list):
                        es["contexts"] = es["contexts"][-4:]
                ex = payload.get("execution")
                if isinstance(ex, dict) and isinstance(ex.get("recentOps"), list):
                    ex["recentOps"] = ex["recentOps"][-16:]
        except Exception:
            pass
        return payload

    

    def scan_target(self, request, key="value"):
        match = request.get("match", "equals")
        if match == "any_number":
            return ("any_number", None)
        if match not in ("equals", "contains"):
            raise _ZSVError("invalid_request", "Unknown match mode.")
        spec = request.get(key)
        if not isinstance(spec, dict) or spec.get("type") not in ("bool", "int", "float", "str"):
            raise _ZSVError("invalid_value", "Search for a number, text or a truth value.")
        value = self.build_scalar(spec, _ZSV_MISSING)
        if match == "contains":
            if not isinstance(value, _zsv_text_type):
                raise _ZSVError("invalid_value", "Contains searches text.")
            value = value.lower()
        return (match, value)

    def scan_test(self, target, value, kind):
        match, wanted = target
        if match == "any_number":
            return kind in ("int", "float")
        if match == "contains":
            return kind == "str" and wanted in _zsv_text(value).lower()
        if isinstance(wanted, bool):
            return kind == "bool" and value == wanted
        if isinstance(wanted, (float,) + _ZSP_INTEGER_TYPES):
            if kind not in ("int", "float"):
                return False
            if isinstance(wanted, float) or kind == "float":
                try:
                    return abs(float(value) - float(wanted)) <= 1e-6 * max(1.0, abs(float(wanted)))
                except OverflowError:
                    return False
            return value == wanted
        return kind == "str" and _zsv_text(value) == wanted

    def scan_namespaces(self, raw):
        if not isinstance(raw, list) or not raw:
            names = [name for name in self.store_dicts if not self.is_engine_store(name)]
            names.append("persistent")
        else:
            names = [name for name in raw[:64] if isinstance(name, _zsv_text_type)]
        valid = []
        for name in names:
            if name in ("persistent", "config", "preferences") or name in self.store_dicts:
                if name not in valid:
                    valid.append(name)
        return valid

    def scan_children(self, namespace, parent, kind, options):
        if kind in ("list", "tuple"):
            return [(u"i:%d" % index, None, item, None)
                    for index, item in enumerate(_zsv_itertools.islice(parent, _ZSV_SCAN_CHILDREN))]
        if kind == "dict":
            return [(u"k:" + self.encode_key(key), None, item, None) for key, item in
                    _zsv_itertools.islice(_zsv_items(parent), _ZSV_SCAN_CHILDREN)]
        if kind in ("set", "frozenset"):
            return [(u"m:" + self.encode_key(item), None, item, None)
                    for item in _zsv_itertools.islice(parent, _ZSV_SCAN_CHILDREN)]
        names = self.visible_names(namespace, parent, kind, options)[:_ZSV_SCAN_CHILDREN]
        return [(u"a:" + _zsv_text(name), name, value, None) for name, value, changed in names]

    def job_scan(self, request):
        target = self.scan_target(request)
        namespaces = self.scan_namespaces(request.get("namespaces"))
        depth = self.bounded_int(request.get("depth"), 1, 0, 3)
        options = {"scope": "all", "show_internal": request.get("show_internal") is True,
                   "show_code": False, "show_engine": False, "search": u""}
        queue = _zsv_collections.deque()
        for namespace in namespaces:
            try:
                root = self.namespace_root(namespace)
            except _ZSVError:
                continue
            for component, name, value, changed in self.scan_children(namespace, root, self.kind(root), options):
                queue.append((namespace, (component,), value, 0))
        candidates = []
        visited = set()
        visits = 0
        truncated = False
        while queue:
            namespace, components, value, level = queue.popleft()
            visits += 1
            if visits & 255 == 0:
                yield visits
            if visits > _ZSV_SCAN_VISITS:
                truncated = True
                break
            kind = self.kind(value)
            if kind in _ZSV_SCALARS:
                if self.scan_test(target, value, kind):
                    candidates.append((namespace, components, value))
                    if len(candidates) >= _ZSV_SCAN_CANDIDATES:
                        truncated = True
                        break
            elif (level < depth and kind in _ZSV_CONTAINERS and id(value) not in visited
                  and len(components) < _ZSV_MAX_COMPONENTS
                  and not self.is_engine_value(value, kind)):
                visited.add(id(value))
                for component, name, child, changed in self.scan_children(namespace, value, kind, options):
                    queue.append((namespace, components + (component,), child, level + 1))
        self.scan_sequence += 1
        identifier = u"scan-%d" % self.scan_sequence
        self.keep_scan(identifier, candidates)
        yield ("done", self.scan_result(identifier, [(item, None) for item in candidates],
                                        visits, truncated))

    def keep_scan(self, identifier, candidates):
        self.scans.pop(identifier, None)
        self.scans[identifier] = candidates
        while len(self.scans) > _ZSV_MAX_SCANS:
            self.scans.popitem(last=False)

    def scan_result(self, identifier, rows, visits, truncated):
        results = []
        for (namespace, components, value), previous in rows[:_ZSV_SCAN_RESULTS]:
            entry = self.describe(namespace, components, value)
            if previous is not _ZSV_MISSING and previous is not None:
                entry["previous"] = self.preview(previous[0])
            results.append(entry)
        return {"scan": identifier, "count": len(rows), "visited": visits,
                "truncated": truncated, "results": results}

    def same_value(self, previous, current):
        return self.kind(previous) == self.kind(current) and previous == current

    def job_narrow(self, request):
        identifier = request.get("scan")
        candidates = self.scans.get(identifier) if isinstance(identifier, _zsv_text_type) else None
        if candidates is None:
            raise _ZSVError("scan_expired", "The scan has expired. Start a new scan.")
        mode = request.get("mode")
        if mode not in ("equals", "not_equals", "contains", "changed", "unchanged", "increased", "decreased"):
            raise _ZSVError("invalid_request", "Unknown narrowing mode.")
        target = None
        if mode in ("equals", "not_equals", "contains"):
            target = self.scan_target({"match": "contains" if mode == "contains" else "equals",
                                       "value": request.get("value")})
        kept = []
        for index, (namespace, components, previous) in enumerate(candidates):
            if index & 127 == 0:
                yield index
            try:
                current = self.resolve(namespace, components)
            except Exception:
                continue
            kind = self.kind(current)
            if kind not in _ZSV_SCALARS:
                continue
            if mode in ("equals", "contains"):
                keep = self.scan_test(target, current, kind)
            elif mode == "not_equals":
                keep = not self.scan_test(target, current, kind)
            elif mode == "changed":
                keep = not self.same_value(previous, current)
            elif mode == "unchanged":
                keep = self.same_value(previous, current)
            else:
                numeric = (kind in ("int", "float") and self.kind(previous) in ("int", "float"))
                keep = numeric and (current > previous if mode == "increased" else current < previous)
            if keep:
                kept.append(((namespace, components, current), (previous,)))
        self.keep_scan(identifier, [row for row, previous in kept])
        yield ("done", self.scan_result(identifier, kept, len(candidates), False))


def _zs_variables_install(renpy):
    global _ZSV_SESSION
    _zs_variables_close()
    try:
        temporary_root = _zsv_os.environ.get("TMPDIR")
        if temporary_root and _zsv_os.path.isabs(temporary_root):
            _ZSV_SESSION = _ZSVariableSession(renpy, temporary_root)
    except Exception:
        _ZSV_SESSION = None
    _zs_player_options_install()


def _zs_variables_poll():
    _zs_player_options_poll()
    session = _ZSV_SESSION
    if session is None:
        return
    control = None
    try:
        control = session.poll()
    except Exception:
        
        pass
    if control is not None:
        raise control


def _zs_variables_close():
    global _ZSV_SESSION
    _ZSV_SESSION = None
    _zs_player_options_close()



















































_ZSO_PROBE_INTERVAL = 0.25
_ZSO_SESSION = None

_ZSG_FLAG = "gallery-unlock-v1"
_ZSG_MAX_DEPTH = 4
_ZSG_SEEN = ("seen_image", "seen_label", "seen_audio")




_ZSG_GALLERY_WORDS = frozenset((
    "cg", "cgs", "art", "arts", "artwork", "artworks", "scene", "scenes",
    "image", "images", "picture", "pictures", "photo", "photos", "extra",
    "extras", "bonus", "bonuses", "collection", "collections", "theater",
    "theatre", "trophy", "trophies"))
_ZSG_GALLERY_PREFIXES = (
    "galler", "replay", "music", "jukebox", "album", "memor", "recollect",
    "omake", "unlock", "ending", "achiev")


_ZSG_MENU_SCREENS = frozenset((
    "navigation", "game_menu", "main_menu", "quick_menu", "say", "choice",
    "input", "confirm", "notify", "skip_indicator", "nvl", "save", "load",
    "file_slots", "preferences", "history", "help", "about"))
_ZSG_MISSING = object()

try:
    _ZSG_TEXT_TYPES = (str, unicode)
except NameError:
    _ZSG_TEXT_TYPES = (str,)
_ZSG_NUMBER_TYPES = _ZSP_INTEGER_TYPES + (float,)


class _ZSGalleryList(list):
    def __contains__(self, item):
        return True


class _ZSGallerySet(set):
    def __contains__(self, item):
        return True


class _ZSGalleryDict(dict):
    def __contains__(self, item):
        return True


class _ZSGalleryMissing(int):
    pass





    __slots__ = ()

    def __new__(cls):
        return int.__new__(cls, 1)

    def __iter__(self):
        return iter(())

    def __len__(self):
        return 0

    def __contains__(self, item):
        return True

    def __getitem__(self, key):
        return True

    def get(self, key, default=None):
        return True

    def keys(self):
        return ()

    def __repr__(self):
        return "True"

    __str__ = __repr__

    def __reduce__(self):
        return (bool, (True,))


_ZSG_MISSING_FIELD = _ZSGalleryMissing()


def _zsg_seen(*args, **kwargs):
    return True


def _zsg_is_gallery_name(name):
    pass
    if isinstance(name, (tuple, list)):
        name = name[0] if name else None
    if not isinstance(name, _ZSG_TEXT_TYPES):
        return False
    for word in _zsv_re.split("[^a-z]+", name.lower()):
        if word in _ZSG_GALLERY_WORDS or word.startswith(_ZSG_GALLERY_PREFIXES):
            return True
    return False


def _zsg_code_owner_is_gallery(frame):
    pass













    skip = 0
    last = None
    while frame is not None:
        node = frame.f_locals.get("self") if frame.f_code.co_name == "execute" else None
        if node is not None and node is not last:
            last = node
            kind = type(node).__name__
            if kind == "SLTransclude":
                skip += 1
            elif kind == "SLScreen":
                if skip:
                    skip -= 1
                else:
                    name = getattr(node, "name", None)
                    if _zsg_is_gallery_name(name):
                        return True
                    if name in _ZSG_MENU_SCREENS:
                        return False
        frame = frame.f_back
    return None


def _zsg_gallery_screen(screens):
    pass





    current = getattr(screens, "_current_screen", None)
    if current is None or not getattr(screens, "current_screen_stack", True):
        return False
    current = getattr(current, "copied_from", None) or current
    if not _zsg_is_gallery_name(getattr(current, "screen_name", None)):
        return False
    owner = _zsg_code_owner_is_gallery(_zsv_sys._getframe(2))
    return True if owner is None else owner


def _zsg_convertible(value):
    kind = type(value)
    if kind in (list, tuple, set, frozenset, dict):
        return True
    module = getattr(kind, "__module__", None) or ""
    return module == "renpy" or module.startswith("renpy.")


def _zsg_unlocked(value, depth=0):
    pass
    if value is False:
        return True
    if isinstance(value, bool):
        return value
    if isinstance(value, _ZSG_NUMBER_TYPES):
        return 1 if value == 0 else value
    if isinstance(value, _ZSG_TEXT_TYPES):
        return value if value else value + " "
    if depth >= _ZSG_MAX_DEPTH or not _zsg_convertible(value):
        return value
    depth += 1
    if isinstance(value, dict):
        return _ZSGalleryDict((key, _zsg_unlocked(item, depth)) for key, item in value.items())
    if isinstance(value, list):
        return _ZSGalleryList(_zsg_unlocked(item, depth) for item in value)
    if isinstance(value, (set, frozenset)):
        items = [_zsg_unlocked(item, depth) for item in value]
        return _ZSGallerySet(items) if isinstance(value, set) else frozenset(items)
    if isinstance(value, tuple):
        return tuple(_zsg_unlocked(item, depth) for item in value)
    return value


class _ZSGalleryUnlock(object):
    def __init__(self, temporary_root):
        self.flag = _zsv_os.path.join(temporary_root, _ZSG_FLAG)
        self.bindings = []
        self.installed = False
        self.exports = None
        self.persistent = None

    def poll(self):
        if not _zsv_os.path.exists(self.flag):
            if self.installed:
                self.remove()
                _zso_refresh()
            return
        modules = _zsv_sys.modules
        exports = modules.get("renpy.exports")
        persistent = getattr(modules.get("renpy.game"), "persistent", None)
        if self.installed and exports is self.exports and persistent is self.persistent:
            return
        self.remove()
        if exports is None:
            return
        self.install(exports, persistent)
        _zso_refresh()

    def install(self, exports, persistent):
        self.installed = True
        self.exports = exports
        self.persistent = persistent
        for name in _ZSG_SEEN:
            if callable(vars(exports).get(name)):
                self.bind(exports, name, _zsg_seen)
        if persistent is None:
            return
        live = persistent
        cls = type(persistent)
        read = cls.__getattribute__
        missing = getattr(cls, "__getattr__", None)
        screens = _zsv_sys.modules.get("renpy.display.screen")

        def __getattribute__(self, name):
            value = read(self, name)
            if self is live and not name.startswith("_") and _zsg_gallery_screen(screens):
                return _zsg_unlocked(value)
            return value

        self.bind(cls, "__getattribute__", __getattribute__)
        if missing is None:
            return

        def __getattr__(self, name):
            if self is live and not name.startswith("_") and _zsg_gallery_screen(screens):
                return _ZSG_MISSING_FIELD
            return missing(self, name)

        self.bind(cls, "__getattr__", __getattr__)

    def bind(self, owner, name, replacement):
        original = vars(owner).get(name, _ZSG_MISSING)
        setattr(owner, name, replacement)
        self.bindings.append((owner, name, original, replacement))

    def remove(self):
        bindings, self.bindings = self.bindings, []
        self.installed = False
        self.exports = self.persistent = None
        for owner, name, original, replacement in reversed(bindings):
            try:
                
                if vars(owner).get(name) is not replacement:
                    continue
                if original is _ZSG_MISSING:
                    delattr(owner, name)
                else:
                    setattr(owner, name, original)
            except Exception:
                pass

    def close(self):
        self.remove()

















_ZST_FILE = "textbox-opacity-v1"
_ZST_BACKGROUND_STYLES = ("window", "say_window", "say_who_window", "namebox",
                          "say_namebox", "nvl_window")
_ZST_TEXT_STYLES = ("say_dialogue", "say_label", "say_thought", "nvl_dialogue", "nvl_label")
_ZST_OUTLINE_AT_OR_BELOW = 60
_ZST_OUTLINE_COLOR = "#000000c0"
_ZST_LIGHT_OUTLINE_COLOR = "#ffffffc0"


def _zst_rgba(color):
    
    
    channels = None
    if isinstance(color, tuple) and len(color) in (3, 4):
        channels = list(color)
    elif isinstance(color, _ZSG_TEXT_TYPES):
        digits = color.strip().lstrip("#")
        try:
            if len(digits) in (3, 4):
                channels = [int(digit * 2, 16) for digit in digits]
            elif len(digits) in (6, 8):
                channels = [int(digits[index:index + 2], 16) for index in range(0, len(digits), 2)]
        except ValueError:
            channels = None
    if channels is None or not all(isinstance(value, _ZSG_NUMBER_TYPES) for value in channels):
        return None
    if len(channels) == 3:
        channels.append(255)
    return tuple(channels)


def _zst_is_dark(color):
    rgba = _zst_rgba(color)
    if rgba is None:
        return False
    red, green, blue = rgba[:3]
    return 0.299 * red + 0.587 * green + 0.114 * blue < 128


def _zst_same_outlines(built, made):
    
    try:
        if len(built) != len(made):
            return False
        for (width, color, x, y), (made_width, made_color, made_x, made_y) in zip(built, made):
            if (width, x, y) != (made_width, made_x, made_y):
                return False
            rgba = _zst_rgba(color)
            if rgba is None or rgba != _zst_rgba(made_color):
                return False
    except (TypeError, ValueError):
        return False
    return True


def _zst_read_percent(path):
    try:
        with open(path, "rb") as stream:
            raw = stream.read(16)
        value = int(raw.decode("ascii").strip())
    except (IOError, OSError, ValueError, UnicodeError):
        return 100
    return min(100, max(0, value))


class _ZSTextboxOpacity(object):
    def __init__(self, temporary_root):
        self.path = _zsv_os.path.join(temporary_root, _ZST_FILE)
        self.key = None
        self.percent = 100
        self.applied_percent = 100
        
        self.entries = []
        
        
        self.originals = {}
        self.made = []
        self.made_outlines = []

    def poll(self):
        try:
            status = _zsv_os.stat(self.path)
            key = (status.st_ino, getattr(status, "st_mtime_ns", status.st_mtime), status.st_size)
        except OSError:
            key = None
        if key != self.key:
            self.key = key
            self.percent = 100 if key is None else _zst_read_percent(self.path)
        if self.percent >= 100:
            if self.entries:
                self.remove()
                self.rebuild()
            return
        if self.entries and self.applied_percent == self.percent and self.intact():
            return
        self.remove()
        if self.apply(self.percent):
            self.rebuild()

    def style_module(self):
        module = _zsv_sys.modules.get("renpy.style")
        styles = getattr(module, "styles", None)
        if not isinstance(styles, dict) or not callable(getattr(module, "rebuild", None)):
            return None, None
        return module, styles

    def intact(self):
        module, styles = self.style_module()
        if styles is None:
            return False
        for name, style, entry in self.entries:
            properties = getattr(style, "properties", None)
            if styles.get((name,)) is not style or not isinstance(properties, list):
                return False
            if not any(item is entry for item in properties):
                return False
        return True

    def original_background(self, name, style, ours):
        try:
            value = style.background
        except Exception:
            return _ZSG_MISSING
        if any(value is made for made in ours):
            return self.originals.get(name, _ZSG_MISSING)
        self.originals[name] = value
        return value

    def apply(self, percent):
        module, styles = self.style_module()
        if styles is None:
            return False
        transform = getattr(_zsv_sys.modules.get("renpy.display.transform"), "Transform", None)
        alpha = percent / 100.0
        changed = False
        
        ours, self.made = self.made, []
        our_outlines, self.made_outlines = self.made_outlines, []
        for name in _ZST_BACKGROUND_STYLES:
            style = styles.get((name,))
            if style is None or not isinstance(getattr(style, "properties", None), list):
                continue
            background = self.original_background(name, style, ours)
            if background is _ZSG_MISSING or background is None:
                continue
            if percent <= 0:
                replacement = None
            elif transform is None:
                continue
            else:
                replacement = transform(child=background, alpha=alpha)
            self.made.append(replacement)
            self.append(name, style, {"background": replacement})
            changed = True
        if changed and percent <= _ZST_OUTLINE_AT_OR_BELOW:
            for name in _ZST_TEXT_STYLES:
                style = styles.get((name,))
                if style is None or not isinstance(getattr(style, "properties", None), list):
                    continue
                try:
                    outlines = style.outlines
                    size = style.size
                    color = style.color
                except Exception:
                    continue
                if outlines and not any(_zst_same_outlines(outlines, made) for made in our_outlines):
                    continue
                width = max(1, int(round(size / 15.0))) if isinstance(size, _ZSG_NUMBER_TYPES) else 2
                outline = _ZST_LIGHT_OUTLINE_COLOR if _zst_is_dark(color) else _ZST_OUTLINE_COLOR
                outlines = [(width, outline, 0, 0)]
                self.made_outlines.append(outlines)
                self.append(name, style, {"outlines": outlines})
        self.applied_percent = percent
        return changed

    def append(self, name, style, entry):
        style.properties.append(entry)
        self.entries.append((name, style, entry))

    def remove(self):
        entries, self.entries = self.entries, []
        self.applied_percent = 100
        for name, style, entry in entries:
            try:
                properties = style.properties
                for index in range(len(properties) - 1, -1, -1):
                    if properties[index] is entry:
                        del properties[index]
            except Exception:
                pass
        return bool(entries)

    def rebuild(self):
        module, styles = self.style_module()
        if module is None:
            return
        try:
            module.rebuild()
        except Exception:
            pass
        _zso_refresh()
        
        current = [entry.get("background") for name, style, entry in self.entries]
        self.made = [made for made in self.made if any(made is item for item in current)]

    def close(self):
        if self.remove():
            self.rebuild()


















_ZSL_FILE = "low-memory-v1"
_ZSL_IMAGE_CACHE_MB = 64
_ZSL_PREDICT_STATEMENTS = 4


class _ZSLowMemory(object):
    def __init__(self, temporary_root):
        self.path = _zsv_os.path.join(temporary_root, _ZSL_FILE)
        self.done = False

    def poll(self):
        if self.done:
            return
        self.done = True
        if not _zsv_os.path.exists(self.path):
            return
        config = _zsv_sys.modules.get("renpy.config")
        if config is None:
            return
        self.lower_image_cache(config)
        predict = getattr(config, "predict_statements", None)
        if isinstance(predict, _ZSP_INTEGER_TYPES) and predict > _ZSL_PREDICT_STATEMENTS:
            config.predict_statements = _ZSL_PREDICT_STATEMENTS
        if getattr(config, "predict_screens", None):
            config.predict_screens = False
        if getattr(config, "cache_surfaces", None):
            config.cache_surfaces = False

    def lower_image_cache(self, config):
        budget = _ZSL_IMAGE_CACHE_MB * 1024 * 1024
        width = getattr(config, "screen_width", None) or 800
        height = getattr(config, "screen_height", None) or 600
        
        
        screen_bytes = 8 * width * height
        screens = getattr(config, "image_cache_size", None)
        has_megabytes = isinstance(getattr(config, "image_cache_size_mb", None), _ZSG_NUMBER_TYPES)
        if isinstance(screens, _ZSG_NUMBER_TYPES):
            current = screens * screen_bytes
        elif has_megabytes:
            current = config.image_cache_size_mb * 1024 * 1024
        else:
            return
        if current <= budget:
            return
        if has_megabytes:
            config.image_cache_size = None
            config.image_cache_size_mb = _ZSL_IMAGE_CACHE_MB
        else:
            config.image_cache_size = max(1, int(budget // screen_bytes))
        cache = getattr(_zsv_sys.modules.get("renpy.display.im"), "cache", None)
        init = getattr(cache, "init", None)
        if callable(init):
            init()

    def close(self):
        pass


def _zso_refresh():
    
    restart = getattr(_zsv_sys.modules.get("renpy.exports"), "restart_interaction", None)
    if callable(restart):
        try:
            restart()
        except Exception:
            pass


class _ZSPlayerOptions(object):
    def __init__(self, temporary_root):
        self.next_probe = 0.0
        self.parts = [_ZSLowMemory(temporary_root), _ZSGalleryUnlock(temporary_root),
                      _ZSTextboxOpacity(temporary_root)]

    def poll(self):
        now = _zsv_clock()
        if now < self.next_probe:
            return
        self.next_probe = now + _ZSO_PROBE_INTERVAL
        for part in self.parts:
            try:
                part.poll()
            except Exception:
                pass

    def close(self):
        for part in reversed(self.parts):
            try:
                part.close()
            except Exception:
                pass


def _zs_player_options_install():
    global _ZSO_SESSION
    _zs_player_options_close()
    try:
        temporary_root = _zsv_os.environ.get("TMPDIR")
        if temporary_root and _zsv_os.path.isabs(temporary_root):
            _ZSO_SESSION = _ZSPlayerOptions(temporary_root)
    except Exception:
        _ZSO_SESSION = None


def _zs_player_options_poll():
    session = _ZSO_SESSION
    if session is None:
        return
    try:
        session.poll()
    except Exception:
        
        pass


def _zs_player_options_close():
    global _ZSO_SESSION
    session, _ZSO_SESSION = _ZSO_SESSION, None
    if session is not None:
        session.close()
