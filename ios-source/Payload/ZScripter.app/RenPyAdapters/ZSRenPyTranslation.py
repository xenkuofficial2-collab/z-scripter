pass






import collections as _zst_collections
import hashlib as _zst_hashlib
import json as _zst_json
import os as _zst_os
import re as _zst_re
import time as _zst_time
import weakref as _zst_weakref

try:
    _zst_string = unicode
    _zst_strings = (basestring,)
except NameError:
    _zst_string = str
    _zst_strings = (str,)

_ZST_SESSION = None
_ZST_EPOCH_SEQUENCE = 0
_ZST_MAX_BYTES = 262144
_ZST_MAX_TEXT_BYTES = 8192
_ZST_MAX_REQUESTS = 64
_ZST_MAX_RECORDS = 256
_ZST_MAX_CACHE = 2048


_ZST_RENDER_ERRORS = (TypeError, ValueError, AttributeError, RuntimeError, IOError, OverflowError)


def _zst_next_context_epoch():
    global _ZST_EPOCH_SEQUENCE
    _ZST_EPOCH_SEQUENCE += 1
    return str(_ZST_EPOCH_SEQUENCE)


def _zst_error_text(error):
    
    
    try:
        return _zst_string(error)
    except UnicodeError:
        return _zst_string(repr(error))


def _zst_text(value, limit=_ZST_MAX_TEXT_BYTES):
    try:
        return (isinstance(value, _zst_strings)
                and len(value.encode("utf-8")) <= limit
                and u"\x00" not in value)
    except UnicodeError:
        return False


class _ZSTCharacterEventCallback(object):
    pass






    def __init__(self, session):
        self._session_ref = _zst_weakref.ref(session)

    def __call__(self, event, **kwargs):
        reference = self._session_ref
        session = _ZST_SESSION if reference is None else reference()
        if session is not None and session.installed:
            session.character_event(event, **kwargs)

    def __getstate__(self):
        return {}

    def __setstate__(self, state):
        self._session_ref = None


class _ZSTTranslationSession(object):
    def __init__(self, renpy, temporary_root):
        self.renpy = renpy
        self.root = _zst_os.path.join(temporary_root, "translation-v1")
        self.session_id = None
        self.generation = -1
        self.enabled = False
        self.contextual = False
        self.prefetch_enabled = True
        self.prefetch_count = 20
        self.prefetch_available = False
        self.prediction_diagnostics = {"observed": 0}
        self.predictions = []
        self.unanchored_predictions = []
        self.prepared = {}
        self.prepared_receipts = _zst_collections.OrderedDict()
        self.prepared_anchor = None
        self.next_prepared = {}
        self.next_prepared_scope = None
        self.display_mode = "original"
        self.text_scale = 1.0
        self.text_displayables = _zst_collections.OrderedDict()
        self.font_available = None
        self.font_path = None
        
        
        self.prepared_language = None
        self.prepared_font_path = None
        self.identity = None
        self.revision = 0
        self.response_revision = -1
        self.last_snapshot = None
        self.next_poll = 0
        self.cache = _zst_collections.OrderedDict()
        self.source_cache_path = None
        self.source_cache_offsets = {}
        self.pending = _zst_collections.OrderedDict()
        self.records = _zst_collections.OrderedDict()
        
        
        self.dialogue_origins = {}
        self.bindings = []
        self.callback_registry = None
        self.character_callback = None
        self.page = None
        self.occurrence = 0
        self.segment = 0
        self.speaker = None
        
        
        self.recent_line_path = _zst_os.path.join(temporary_root, "recent-line-v1.json")
        self.recent_line_id = None
        self.recent_line_sequence = 0
        self.say_depth = 0
        self.context_epoch = _zst_next_context_epoch()
        self.navigation_depth = 0
        self.legacy = False
        self.text_kind = None
        self.tag_kind = None
        self.paragraph_kind = None
        self.installed = False
        self.rendering = None
        self.rendering_failure = None
        self.original_update = None
        self.active_renders = []

    def read(self, name):
        
        try:
            with open(_zst_os.path.join(self.root, name), "rb") as stream:
                raw = stream.read(_ZST_MAX_BYTES + 1)
            if len(raw) > _ZST_MAX_BYTES:
                return None
            value = _zst_json.loads(raw.decode("utf-8"))
            return value if isinstance(value, dict) else None
        except (IOError, OSError, ValueError, UnicodeError):
            return None

    def write_snapshot(self, value):
        def encode(item):
            return _zst_json.dumps(item, ensure_ascii=False,
                                  separators=(",", ":")).encode("utf-8")

        
        
        
        fitted = dict(value)
        requests = list(fitted.get("requests", ()))[:_ZST_MAX_REQUESTS]
        predictions = list(fitted.pop("predictions", ()))[:self.prefetch_count]
        fitted["requests"] = []
        fitted["predictions"] = []
        fitted["revision"] = self.revision + 1
        empty_envelope = encode(fitted)
        first_request_size = len(encode(requests[0])) if requests else 0
        if (len(empty_envelope) + first_request_size > _ZST_MAX_BYTES
                and fitted.get("page") is not None):
            fitted["page"] = None
            reason = "The current dialogue is too large for the comparison overlay. Translation requests continue."
            if fitted.get("fallback_reason"):
                reason = fitted["fallback_reason"] + " " + reason
            fitted["fallback_reason"] = reason
            empty_envelope = encode(fitted)

        
        
        
        remaining = _ZST_MAX_BYTES - len(empty_envelope)
        for request in requests:
            size = len(encode(request)) + (1 if fitted["requests"] else 0)
            if size > remaining:
                break
            fitted["requests"].append(request)
            remaining -= size
        
        
        for prediction in predictions:
            size = len(encode(prediction)) + (1 if fitted["predictions"] else 0)
            if size > remaining:
                break
            fitted["predictions"].append(prediction)
            remaining -= size
        comparison_value = dict(fitted)
        comparison_value.pop("revision")
        comparison = _zst_json.dumps(comparison_value, ensure_ascii=False,
                                     sort_keys=True, separators=(",", ":"))
        if comparison == self.last_snapshot:
            return
        raw = encode(fitted)
        try:
            
            
            staging = _zst_os.path.join(self.root, "snapshot.pending")
            with open(staging, "wb") as stream:
                stream.write(raw)
            _zst_os.rename(staging, _zst_os.path.join(self.root, "snapshot.json"))
            self.revision = fitted["revision"]
            self.last_snapshot = comparison
        except (IOError, OSError):
            pass

    def remember_text_displayable(self, displayable):
        
        
        key = id(displayable)
        try:
            reference = _zst_weakref.ref(displayable)
        except TypeError:
            return
        prior = self.text_displayables.pop(key, None)
        self.text_displayables[key] = reference
        if prior is None or prior() is not displayable:
            
            
            
            
            
            
            self.invalidate_displayable(displayable, redraw=False)
        while len(self.text_displayables) > 1024:
            self.text_displayables.popitem(last=False)

    def invalidate_text_presentation(self):
        for key, reference in tuple(self.text_displayables.items()):
            displayable = reference()
            if displayable is None:
                self.text_displayables.pop(key, None)
            else:
                self.invalidate_displayable(displayable)

    def recover_rendering(self, displayable, error):
        pass





        rendering = self.rendering
        if rendering is None or not rendering.translated(displayable):
            return False
        reason = ("Native translation rendering failed; displaying the original text: "
                  + _zst_error_text(error))[:512]
        self.rendering_failure = reason
        rendering.error = reason
        if not rendering.live_values(displayable):
            
            
            rendering.prepared_failure = True
        
        
        self.invalidate()
        record = self.records.get(id(displayable))
        if record is not None and record["ref"]() is displayable:
            groups = [list(group) for group in record["groups"]]
            displayable.tokens = groups if self.legacy else groups[0]
            record["translated_positions"] = [[] for group in groups]
        return True

    def invalidate_displayable(self, displayable, redraw=True):
        if self.legacy:
            displayable.needs_update = True
            displayable.laidout = None
        else:
            displayable.dirty = True
            kill_layout = getattr(displayable, "kill_layout", None)
            if callable(kill_layout):
                kill_layout()
        if redraw:
            self.renpy.display.render.redraw(displayable, 0)

    def invalidate(self):
        for key, record in tuple(self.records.items()):
            displayable = record["ref"]()
            if displayable is None:
                self.records.pop(key, None)
                continue
            self.invalidate_displayable(displayable)

    def predicting(self):
        return bool(getattr(getattr(self.renpy.display, "predict", None), "predicting", False))

    def trim_records(self):
        while len(self.records) > _ZST_MAX_RECORDS:
            candidate = next((key for key, record in self.records.items()
                              if record["ref"]() is None or not record["rendered"]), None)
            if candidate is None:
                candidate = next(iter(self.records))
            record = self.records.pop(candidate)
            displayable = record["ref"]()
            if displayable is not None:
                
                
                
                groups = [list(group) for group in record["groups"]]
                displayable.tokens = groups if self.legacy else groups[0]
                
                
                
                self.invalidate_displayable(displayable, redraw=False)

    def editable(self, displayable):
        
        
        
        behavior = getattr(getattr(self.renpy, "display", None), "behavior", None)
        input_type = getattr(behavior, "Input", None)
        return input_type is not None and isinstance(displayable, input_type)

    def prepare_render(self, displayable):
        if self.editable(displayable) or self.predicting():
            return
        primed = self.prime_prepared_translation(displayable)
        key = id(displayable)
        record = self.records.get(key)
        if (primed or record is None or record["ref"]() is not displayable or
                record.get("tokens_identity") != id(getattr(displayable, "tokens", None))):
            if not callable(self.original_update):
                return
            
            
            
            if self.legacy:
                displayable.needs_update = True
            self.original_update(displayable)
            self.remember(displayable, getattr(displayable, "tokens", None), rendered=True)
            record = self.records.get(key)
        if record is not None:
            record["rendered"] = True
            self.records.pop(key)
            self.records[key] = record

    def prime_prepared_translation(self, displayable):
        
        
        
        if (not self.enabled or not self.prefetch_enabled or not self.next_prepared
                or self.next_prepared_scope != self.current_scope()[:2]
                or (getattr(displayable, "start", None) is None
                    and getattr(displayable, "slow_done", None) is None)):
            return False
        origin = self.dialogue_origin(displayable, create=True)
        if origin["scope"][:2] != self.current_scope()[:2]:
            return False
        source = getattr(displayable, "text", None)
        if isinstance(source, _zst_strings):
            source = [source]
        if (not isinstance(source, (list, tuple))
                or not all(_zst_text(part) for part in source)):
            return False
        source = u"".join(source).strip()
        translated = self.next_prepared.pop((source, origin["scope"][3]), None)
        if translated is None:
            return False
        key = self.key(source, origin["scope"])
        self.cache[key] = translated
        self.pending.pop(key, None)
        while len(self.cache) > _ZST_MAX_CACHE:
            self.cache.popitem(last=False)
        self.invalidate_displayable(displayable)
        return True

    def accept_control(self, value):
        if not value or value.get("protocol") != 1:
            return False
        session_id = value.get("session_id")
        generation = value.get("generation")
        if (not _zst_text(session_id, 128) or not session_id
                or isinstance(generation, bool)
                or not isinstance(generation, (int, type(2 ** 64)))
                or not 0 <= generation < 2 ** 64
                or not isinstance(value.get("enabled"), bool)
                or value.get("display_mode") not in ("original", "translated")
                or not _zst_text(value.get("source_language"), 64)
                or not _zst_text(value.get("target_language"), 64)):
            return False
        
        
        if self.session_id is not None and session_id != self.session_id:
            return False
        if generation < self.generation:
            return False
        identity = (value["source_language"], value["target_language"])
        if generation == self.generation and identity != self.identity:
            return False
        font_available = value.get("font_available")
        if font_available is not None and not isinstance(font_available, bool):
            return False
        contextual = value.get("contextual", False)
        if not isinstance(contextual, bool):
            return False
        prefetch_enabled = value.get("prefetch_enabled", True)
        if not isinstance(prefetch_enabled, bool):
            return False
        prefetch_count = value.get("prefetch_count", 20)
        if (isinstance(prefetch_count, bool) or not isinstance(prefetch_count, int)
                or not 1 <= prefetch_count <= 50
                or not isinstance(value.get("source_cache", False), bool)):
            return False
        text_scale = value.get("text_scale", 1.0)
        if (isinstance(text_scale, bool) or not isinstance(text_scale, (int, float))
                or not 0.5 <= text_scale <= 2.0):
            return False
        prepared_language = value.get("prepared_language")
        if prepared_language is not None and (not _zst_text(prepared_language, 64) or not prepared_language):
            return False
        prepared_font_available = value.get("prepared_font_available", False)
        if not isinstance(prepared_font_available, bool):
            return False
        prepared_font_path = _zst_os.path.join(self.root, "prepared-font-%s.ttf" % generation)
        if not (prepared_language and prepared_font_available and _zst_os.path.isfile(prepared_font_path)):
            prepared_font_path = None
        prepared_changed = (prepared_language != self.prepared_language
                            or prepared_font_path != self.prepared_font_path)
        scale_changed = text_scale != self.text_scale
        font_path = _zst_os.path.join(self.root, "translation-font-%s.ttf" % generation)
        if font_available and not _zst_os.path.isfile(font_path):
            font_available = False
        changed = (scale_changed or prepared_changed or generation != self.generation
                   or value["enabled"] != self.enabled
                   or value["display_mode"] != self.display_mode
                   or font_available != self.font_available
                   or contextual != self.contextual)
        if generation != self.generation or contextual != self.contextual:
            self.cache.clear()
            self.prepared_receipts.clear()
            self.pending.clear()
            self.response_revision = -1
            self.page = None
        if generation != self.generation or contextual != self.contextual or not prefetch_enabled or not value["enabled"]:
            self.predictions = []
            self.unanchored_predictions = []
            self.prepared.clear()
            self.prepared_anchor = None
            self.next_prepared.clear()
            self.next_prepared_scope = None
        self.prefetch_enabled = prefetch_enabled
        self.prefetch_count = prefetch_count
        self.text_scale = float(text_scale)
        self.prepared_language = prepared_language
        self.prepared_font_path = prepared_font_path
        if scale_changed or prepared_changed:
            
            
            self.invalidate_text_presentation()
        self.session_id = session_id
        self.generation = generation
        self.identity = identity
        self.enabled = value["enabled"]
        self.contextual = contextual
        seed_path = (_zst_os.path.join(self.root, "source-cache-%s.jsonl" % generation)
                     if self.enabled and not contextual and value.get("source_cache", False) else None)
        if seed_path != self.source_cache_path:
            self.load_source_cache(seed_path)
        self.display_mode = value["display_mode"]
        self.font_available = font_available
        self.font_path = font_path if font_available else None
        if changed and self.rendering is not None:
            self.rendering.reconfigure()
        return changed

    def accept_response(self, value):
        if (not value or value.get("protocol") != 1
                or value.get("session_id") != self.session_id
                or value.get("generation") != self.generation):
            return False
        revision = value.get("revision")
        entries = value.get("translations")
        prepared = value.get("prepared", [])
        if (isinstance(revision, bool)
                or not isinstance(revision, (int, type(2 ** 64)))
                or revision <= self.response_revision
                or not isinstance(entries, list)
                or len(entries) > _ZST_MAX_REQUESTS
                or not isinstance(prepared, list) or len(prepared) > 50):
            return False
        self.response_revision = revision
        changed = False
        for entry in entries:
            if not isinstance(entry, dict):
                continue
            key = entry.get("id")
            if not isinstance(key, _zst_string) or key not in self.pending:
                continue
            translated = entry.get("text")
            if translated is None:
                if not _zst_text(entry.get("error"), 2048):
                    continue
                
                
            elif not _zst_text(translated) or not translated.strip():
                continue
            self.pending.pop(key, None)
            self.cache[key] = translated
            changed = True
            while len(self.cache) > _ZST_MAX_CACHE:
                self.cache.popitem(last=False)
        if self.enabled and self.prefetch_enabled and (self.page or not self.contextual):
            anchor = (self.page.get("context_epoch"), self.page["id"]) if self.page else (None, None)
            if self.prepared_anchor != anchor:
                self.prepared.clear()
                self.prepared_anchor = anchor
            for entry in prepared:
                if not isinstance(entry, dict):
                    continue
                source, speaker, translated = entry.get("source"), entry.get("speaker"), entry.get("text")
                if (not _zst_text(source) or not source.strip()
                        or (speaker is not None and not _zst_text(speaker, 512))
                        or not _zst_text(translated) or not translated.strip()):
                    continue
                if not self.contextual:
                    
                    
                    
                    key = self.key(source)
                    self.cache[key] = translated
                    self.pending.pop(key, None)
                    while len(self.cache) > _ZST_MAX_CACHE:
                        self.cache.popitem(last=False)
                    changed = True
                    receipt = entry.get("id")
                    if _zst_text(receipt, 64):
                        self.prepared_receipts[receipt] = True
                        while len(self.prepared_receipts) > 100:
                            self.prepared_receipts.popitem(last=False)
                if (entry.get("context_epoch"), entry.get("anchor_page_id")) != anchor:
                    continue
                candidate = {"source": source, "speaker": speaker, "anchor_page_id": anchor[1]}
                if candidate in self.predictions and len(self.prepared) < self.prefetch_count:
                    self.prepared[(source, speaker)] = translated
                    receipt = entry.get("id")
                    if _zst_text(receipt, 64):
                        self.prepared_receipts[receipt] = True
                        while len(self.prepared_receipts) > 100:
                            self.prepared_receipts.popitem(last=False)
        return changed

    def load_source_cache(self, path):
        
        
        self.source_cache_path = path
        self.source_cache_offsets = {}
        if path is None:
            return
        try:
            with open(path, "rb") as stream:
                header = _zst_json.loads(stream.readline(_ZST_MAX_BYTES).decode("utf-8"))
                if (header.get("session_id") != self.session_id
                        or header.get("generation") != self.generation):
                    return
                while True:
                    offset = stream.tell()
                    line = stream.readline(_ZST_MAX_BYTES + 1)
                    if not line:
                        break
                    if len(line) > _ZST_MAX_BYTES:
                        self.source_cache_offsets.clear()
                        return
                    entry = _zst_json.loads(line.decode("utf-8"))
                    source, text = entry.get("source"), entry.get("text")
                    if _zst_text(source) and _zst_text(text) and text.strip():
                        self.source_cache_offsets[_zst_hashlib.sha256(source.encode("utf-8")).hexdigest()] = offset
        except (IOError, OSError, ValueError, UnicodeError, AttributeError):
            self.source_cache_offsets.clear()

    def saved_translation(self, source):
        if self.contextual or self.source_cache_path is None:
            return None
        offset = self.source_cache_offsets.get(_zst_hashlib.sha256(source.encode("utf-8")).hexdigest())
        if offset is None:
            return None
        try:
            with open(self.source_cache_path, "rb") as stream:
                stream.seek(offset)
                entry = _zst_json.loads(stream.readline(_ZST_MAX_BYTES).decode("utf-8"))
            text = entry.get("text")
            if entry.get("source") == source and _zst_text(text) and text.strip():
                return text
        except (IOError, OSError, ValueError, UnicodeError, AttributeError):
            pass
        return None

    def key(self, text, origin_scope=None):
        source = text.encode("utf-8")
        if self.contextual:
            
            
            
            scope = _zst_json.dumps(origin_scope or self.current_scope(),
                                   ensure_ascii=True, separators=(",", ":"))
            source = b"zs-context-v1\x00" + scope.encode("utf-8") + b"\x00" + source
        digest = _zst_hashlib.sha256(source).hexdigest()
        return "%s:%s:%s" % (self.session_id, self.generation, digest)

    def literal_speaker(self, value):
        
        
        
        if not _zst_text(value, 4096):
            return None
        plain = _zst_re.sub(r"\{\{|\{[^}]*\}",
                           lambda match: "{" if match.group() == "{{" else "", value).strip()
        return plain if plain and _zst_text(plain, 512) else None

    def reset_context(self):
        
        
        
        self.context_epoch = _zst_next_context_epoch()
        self.predictions = []
        self.unanchored_predictions = []
        self.prepared.clear()
        self.prepared_anchor = None
        self.next_prepared.clear()
        self.next_prepared_scope = None
        self.pending.clear()
        if self.contextual:
            self.cache.clear()
        self.page = None
        self.speaker = None
        self.invalidate()

    def replace(self, text, request, kind, page_id, for_compare=False, origin_scope=None):
        if not self.enabled or not _zst_text(text):
            return text
        core = text.strip()
        if not core or not any(c.isalpha() for c in core):
            return text
        key = self.key(core, origin_scope)
        if key not in self.cache:
            saved = self.saved_translation(core)
            if saved is not None:
                self.cache[key] = saved
                while len(self.cache) > _ZST_MAX_CACHE:
                    self.cache.popitem(last=False)
        if key in self.cache:
            translated = self.cache[key]
            if (translated is not None and self.display_mode == "translated"
                    and (for_compare or (self.rendering_failure is None and
                         (self.font_available is not False or self.rendering is not None)))):
                leading = text[:len(text) - len(text.lstrip())]
                trailing = text[len(text.rstrip()):]
                return leading + translated.strip() + trailing
        elif request and key not in self.pending:
            if kind == "dialogue" and len(self.pending) >= _ZST_MAX_REQUESTS:
                
                
                
                for candidate, item in tuple(self.pending.items()):
                    if item["kind"] != "dialogue" or item["page_id"] != page_id:
                        self.pending.pop(candidate, None)
                        break
            if len(self.pending) < _ZST_MAX_REQUESTS:
                self.pending[key] = {
                    "id": key, "text": core, "kind": kind,
                    "page_id": page_id,
                }
        return text

    def transform(self, tokens, request=False, kind="text", page_id="", for_compare=False,
                  translated_positions=None, origin_scope=None):
        pass
        output = []
        run = []

        def flush():
            if not run:
                return
            source = u"".join(item[1] for item in run)
            translated = self.replace(source, request, kind, page_id, for_compare, origin_scope)
            if translated == source:
                output.extend(run)
                del run[:]
                return
            use_legacy_font_tag = self.font_path and not for_compare and self.rendering is None
            if use_legacy_font_tag:
                output.append((self.tag_kind, "font=" + self.font_path))
            if self.legacy:
                
                
                for part in _zst_re.findall(r"\s+|\S+", translated):
                    if translated_positions is not None:
                        translated_positions.append(len(output))
                    output.append(("space" if part.isspace() else "word", _zst_string(part)))
            else:
                if translated_positions is not None:
                    translated_positions.append(len(output))
                output.append((self.text_kind, _zst_string(translated)))
            if use_legacy_font_tag:
                output.append((self.tag_kind, "/font"))
            del run[:]

        for token in tokens:
            token_kind, value = token
            if ((self.legacy and token_kind in ("word", "space"))
                    or token_kind == self.text_kind):
                if _zst_text(value):
                    run.append(token)
                    continue
            flush()
            output.append(token)
        flush()
        return output

    def plain(self, tokens):
        output = []
        for kind, value in tokens:
            if kind == self.tag_kind and value in ("_end", "done"):
                break
            if ((self.legacy and kind in ("word", "space"))
                    or kind == self.text_kind):
                if _zst_text(value):
                    output.append(value)
            elif kind == self.paragraph_kind or kind == "newline":
                output.append(u"\n")
        return u"".join(output)

    def current_scope(self):
        return (self.context_epoch, self.occurrence, self.segment, self.speaker)

    def dialogue_origin(self, displayable, create=False):
        key = id(displayable)
        origin = self.dialogue_origins.get(key)
        
        
        source = getattr(displayable, "text", None)
        if isinstance(source, _zst_strings):
            source = [source]
        if not isinstance(source, (list, tuple)) or not all(
                isinstance(part, _zst_strings) for part in source):
            source = None
        identity = None if source is None else _zst_hashlib.sha256(
            _zst_json.dumps(source, ensure_ascii=True).encode("utf-8")).hexdigest()
        if origin is not None and (origin["ref"]() is not displayable
                                   or origin["source_identity"] != identity):
            self.dialogue_origins.pop(key, None)
            origin = None
        if origin is None and create:
            weak_session = _zst_weakref.ref(self)
            def released(reference):
                session = weak_session()
                if session is not None:
                    entry = session.dialogue_origins.get(key)
                    if entry is not None and entry["ref"] is reference:
                        session.dialogue_origins.pop(key, None)
            origin = {"ref": _zst_weakref.ref(displayable, released),
                      "source_identity": identity, "scope": self.current_scope(), "page_id": None}
            self.dialogue_origins[key] = origin
        if origin is not None and origin["scope"][:2] == self.current_scope()[:2]:
            
            
            epoch, occurrence, _, speaker = origin["scope"]
            origin["scope"] = (epoch, occurrence, self.segment, speaker)
        return origin

    def remember(self, displayable, tokens, rendered=False):
        if tokens is None or self.editable(displayable) or self.predicting():
            return
        try:
            reference = _zst_weakref.ref(displayable)
        except TypeError:
            return
        groups = [list(group) for group in tokens] if self.legacy else [list(tokens)]
        
        
        if sum(len(group) for group in groups) > 8192:
            return
        key = id(displayable)
        prior = self.records.get(key)
        rendered = bool(rendered or any(item is displayable for item in self.active_renders)
                        or (prior and prior["ref"]() is displayable and prior["rendered"]))
        self.records.pop(key, None)
        self.records[key] = {"ref": reference, "groups": groups, "rendered": rendered}
        self.trim_records()
        if key not in self.records:
            return
        origin = self.dialogue_origin(displayable)
        translated = []
        positions = []
        for group in groups:
            marked = []
            translated.append(self.transform(group, translated_positions=marked,
                origin_scope=None if origin is None else origin["scope"]))
            positions.append(marked)
        self.records[key]["translated_positions"] = positions
        displayable.tokens = translated if self.legacy else translated[0]
        self.records[key]["tokens_identity"] = id(displayable.tokens)

    def rendered(self, displayable):
        if self.editable(displayable) or self.predicting():
            return
        record = self.records.get(id(displayable))
        if not record or record["ref"]() is not displayable:
            return
        record["rendered"] = True
        
        
        dialogue = (getattr(displayable, "start", None) is not None
                    or getattr(displayable, "slow_done", None) is not None)
        start = getattr(displayable, "start", getattr(displayable, "slow_start", None))
        end = getattr(displayable, "end", getattr(displayable, "slow_end", None))
        kind = "dialogue" if dialogue else "text"
        flat = [token for group in record["groups"] for token in group]
        
        
        
        source_id = _zst_hashlib.sha256(self.plain(flat).encode("utf-8")).hexdigest()[:16]
        origin = self.dialogue_origin(displayable, create=dialogue)
        if origin is not None:
            dialogue, kind = True, "dialogue"
        scope = self.current_scope() if origin is None else origin["scope"]
        active = scope[:2] == self.current_scope()[:2]
        page_id = "%s:%s:%s:%s:%s" % (scope[1], scope[2], start, end, source_id)
        if origin is not None:
            if active or origin["page_id"] is None:
                origin["page_id"] = page_id
            page_id = origin["page_id"]
        self.transform(flat, request=True, kind=kind, page_id=page_id, origin_scope=scope)
        if dialogue and active:
            if self.page is None or self.page["id"] != page_id:
                self.predictions = [dict(candidate, anchor_page_id=page_id)
                                    for candidate in self.unanchored_predictions]
                self.unanchored_predictions = []
            self.page = {"id": page_id, "tokens": flat, "speaker": scope[3],
                         "context_epoch": scope[0], "scope": scope}

    def character_event(self, event, **kwargs):
        if event == "begin":
            
            
            if self.enabled and self.prefetch_enabled:
                self.accept_response(self.read("response.json"))
            anchor = None if self.page is None else (self.page.get("context_epoch"), self.page["id"])
            self.next_prepared = dict(self.prepared) if anchor is not None and anchor == self.prepared_anchor else {}
            self.prepared.clear()
            self.prepared_anchor = None
            if not self.say_depth:
                
                
                self.speaker = None
            self.occurrence += 1
            self.next_prepared_scope = (self.context_epoch, self.occurrence)
            self.segment = 0
            self.page = None
        elif event == "show":
            self.segment += 1
        if event in ("begin", "show"):
            self.predictions = []
            self.unanchored_predictions = []
            
            
            
            
            self.pending.clear()
            self.invalidate()

    def poll(self):
        now = getattr(_zst_time, "monotonic", _zst_time.time)()
        if now < self.next_poll:
            return
        self.next_poll = now + 0.05
        try:
            self.publish_recent_line()
        except Exception:
            pass
        changed = self.accept_control(self.read("control.json"))
        if self.session_id is None:
            return
        if self.enabled:
            changed = self.accept_response(self.read("response.json")) or changed
        if changed:
            self.invalidate()
        requests = list(self.pending.values()) if self.enabled else []
        page = None
        if self.enabled and self.page:
            context = self.renpy.game.context()
            if not (getattr(context, "_menu", False)
                    or getattr(context, "_main_menu", False)
                    or getattr(self.renpy.store, "main_menu", False)):
                original = self.plain(self.page["tokens"])
                
                
                saved_mode = self.display_mode
                self.display_mode = "translated"
                try:
                    translated = self.plain(self.transform(self.page["tokens"], for_compare=True,
                                                           origin_scope=self.page.get("scope")))
                finally:
                    self.display_mode = saved_mode
                if _zst_text(original, 32768) and _zst_text(translated, 32768):
                    page = {"id": self.page["id"], "original": original,
                            "translated": translated if translated != original else None,
                            "speaker": self.page.get("speaker"),
                            "context_epoch": self.page.get("context_epoch", self.context_epoch)}
        self.write_snapshot({"protocol": 1, "session_id": self.session_id,
                             "generation": self.generation, "page": page,
                             "text_scale": self.text_scale,
                             "prefetch_available": self.prefetch_available,
                             "prefetch_enabled": self.prefetch_enabled,
                             "prepared_receipts": list(self.prepared_receipts),
                             "prefetch_diagnostics": self.prediction_diagnostics,
                             "predictions": self.predictions if page and self.prefetch_enabled else [],
                             "native_display": (not self.rendering.error if self.rendering is not None
                                                else self.rendering_failure is None and self.font_available is not False),
                             "fallback_reason": (self.rendering.error if self.rendering is not None else
                                                 self.rendering_failure or (
                                                 "The selected language has no supported game font. "
                                                 "Translation is shown in the overlay."
                                                 if self.font_available is False else None)),
                             "requests": requests})

    def recent_plain(self, tokens):
        
        output = []
        ruby = 0
        for kind, value in tokens:
            if kind == self.tag_kind:
                name = value.split("=", 1)[0] if isinstance(value, _zst_strings) else ""
                if name in ("_end", "done"):
                    break
                if name in ("rt", "art"):
                    ruby += 1
                elif name in ("/rt", "/art"):
                    ruby = max(0, ruby - 1)
            elif ruby:
                continue
            elif (self.legacy and kind in ("word", "space")) or kind == self.text_kind:
                if isinstance(value, _zst_strings):
                    output.append(value)
            elif kind == self.paragraph_kind or kind == "newline":
                output.append(u"\n")
        return u"".join(output)

    def recent_source(self, tokens):
        
        
        
        runs, run = [], []
        for kind, value in tokens:
            if ((self.legacy and kind in ("word", "space"))
                    or kind == self.text_kind) and _zst_text(value):
                run.append(value)
                continue
            if run:
                runs.append(u"".join(run))
                run = []
        if run:
            runs.append(u"".join(run))
        cores = [core for core in (item.strip() for item in runs)
                 if core and any(c.isalpha() for c in core)]
        return cores[0] if len(cores) == 1 and _zst_text(cores[0]) else None

    def publish_recent_line(self):
        pass







        page = self.page
        if page is None or page["id"] == self.recent_line_id:
            return
        self.recent_line_id = page["id"]
        if getattr(self.renpy.game.context(), "_main_menu", False):
            return
        text = self.recent_plain(page["tokens"])
        if not text.strip() or not _zst_text(text):
            return
        speaker = page.get("speaker")
        source = self.recent_source(page["tokens"])
        self.recent_line_sequence += 1
        raw = _zst_json.dumps({"protocol": 1, "sequence": self.recent_line_sequence,
                               "epoch": _zst_string(page.get("context_epoch")),
                               "speaker": speaker if _zst_text(speaker, 512) else None,
                               "text": text,
                               "source": source if source != text else None},
                              ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        staging = self.recent_line_path + ".pending"
        try:
            with open(staging, "wb") as stream:
                stream.write(raw)
            _zst_os.rename(staging, self.recent_line_path)
        except (IOError, OSError):
            pass

    def observe_prediction(self, statement):
        self.observe_prediction_node(statement)
        if self.contextual or not self.enabled or not self.prefetch_enabled:
            return
        
        
        
        ast = getattr(self.renpy, "ast", None)
        straight = tuple(owner for owner in (getattr(ast, name, None) for name in
            ("Say", "TranslateSay", "Show", "Hide", "Scene", "With", "Pass", "Label", "EndTranslate"))
            if owner is not None)
        visited = set()
        for unused in range(self.prefetch_count * 8):
            if type(statement) not in straight or id(statement) in visited:
                break
            visited.add(id(statement))
            statement = getattr(statement, "next", None)
            if type(statement) not in straight:
                break
            self.observe_prediction_node(statement)
            if len(self.predictions) + len(self.unanchored_predictions) >= self.prefetch_count:
                break

    def observe_prediction_node(self, statement):
        
        
        self.prediction_diagnostics = diagnostic = {
            "observed": min(65535, self.prediction_diagnostics["observed"] + 1),
            "enabled": self.enabled, "prefetch_enabled": self.prefetch_enabled,
            "has_page": self.page is not None, "has_occurrence": self.occurrence > 0,
            "text_filter": bool(getattr(self.renpy.config, "say_menu_text_filter", None)),
        }
        if (not self.enabled or not self.prefetch_enabled
                or (self.page is None and self.occurrence == 0)
                or len(self.predictions) + len(self.unanchored_predictions) >= self.prefetch_count
                or getattr(self.renpy.config, "say_menu_text_filter", None)):
            return
        ast = getattr(self.renpy, "ast", None)
        owners = (getattr(ast, "Say", None), getattr(ast, "TranslateSay", None))
        diagnostic["exact_say"] = type(statement) in owners
        if type(statement) not in owners:
            return
        
        
        
        
        
        source = getattr(statement, "what", None)
        diagnostic["literal_source"] = _zst_text(source) and not any(marker in source for marker in ("[", "{", "%"))
        diagnostic["has_arguments"] = getattr(statement, "arguments", None) is not None
        diagnostic["interact"] = bool(getattr(statement, "interact", True))
        if (not _zst_text(source) or not source.strip()
                or any(marker in source for marker in ("[", "{", "%"))
                or getattr(statement, "arguments", None) is not None
                or not getattr(statement, "interact", True)):
            return
        source = source.strip()
        who = getattr(statement, "who", None)
        diagnostic["literal_who"] = who is None or bool(getattr(statement, "who_fast", False))
        if who is not None and (not getattr(statement, "who_fast", False) or not _zst_text(who, 128)):
            return
        character = vars(self.renpy.store).get(who if who is not None else "narrator")
        character_type = getattr(getattr(self.renpy, "character", None), "ADVCharacter", None)
        diagnostic["exact_character"] = type(character) is character_type
        if character_type is None or type(character) is not character_type:
            return
        properties = vars(character)
        diagnostic["custom_character_behavior"] = any(properties.get(key) for key in
            ("dynamic", "condition", "who_prefix", "who_suffix", "what_prefix", "what_suffix"))
        if any(properties.get(key) for key in ("dynamic", "condition", "who_prefix", "who_suffix",
                                               "what_prefix", "what_suffix")):
            return
        speaker = properties.get("name")
        if speaker is not None and (not _zst_text(speaker, 512)
                or any(marker in speaker for marker in ("[", "{", "%"))):
            return
        candidate = {"source": source, "speaker": self.literal_speaker(speaker)}
        if self.page is None:
            
            
            
            if candidate not in self.unanchored_predictions:
                self.unanchored_predictions.append(candidate)
        else:
            candidate["anchor_page_id"] = self.page["id"]
            if candidate not in self.predictions:
                self.predictions.append(candidate)

    def install_prediction(self):
        owner = getattr(getattr(self.renpy, "ast", None), "Say", None)
        original = getattr(owner, "predict", None)
        if not callable(original):
            return
        session = self
        def predicted(statement, *args, **kwargs):
            result = original(statement, *args, **kwargs)
            try:
                session.observe_prediction(statement)
            except Exception:
                pass
            return result
        self.bindings.append((owner, "predict", "predict" in vars(owner),
                              vars(owner).get("predict"), predicted))
        owner.predict = predicted
        self.prefetch_available = True

    def install(self):
        text_module = getattr(getattr(self.renpy, "text", None), "text", None)
        if text_module is None:
            text_module = getattr(self.renpy.display, "text", None)
        owner = getattr(text_module, "Text", None)
        if owner is None:
            return
        update = getattr(owner, "update", None)
        render = getattr(owner, "render", None)
        if not callable(update) or not callable(render):
            return
        self.legacy = not callable(getattr(owner, "get_displayables", None))
        self.text_kind = "word" if self.legacy else getattr(text_module, "TEXT", 0)
        self.tag_kind = "tag" if self.legacy else getattr(text_module, "TAG", 1)
        self.paragraph_kind = "newline" if self.legacy else getattr(text_module, "PARAGRAPH", 2)
        session = self
        self.original_update = update

        def translated_update(displayable, *args, **kwargs):
            
            
            did_update = not session.legacy or getattr(displayable, "needs_update", True)
            result = update(displayable, *args, **kwargs)
            if did_update:
                try:
                    session.remember(displayable, getattr(displayable, "tokens", None))
                except Exception:
                    pass
            return result

        def translated_render(displayable, *args, **kwargs):
            session.remember_text_displayable(displayable)
            rendering = session.rendering
            if rendering is not None:
                rendering.active.append(displayable)
            session.active_renders.append(displayable)
            try:
                try:
                    session.prepare_render(displayable)
                    result = render(displayable, *args, **kwargs)
                except _ZST_RENDER_ERRORS as error:
                    if not session.recover_rendering(displayable, error):
                        raise
                    result = render(displayable, *args, **kwargs)
            finally:
                session.active_renders.pop()
                if rendering is not None:
                    rendering.active.pop()
            try:
                session.rendered(displayable)
            except Exception:
                pass
            return result

        wrappers = [("update", translated_update), ("render", translated_render)]
        get_placement = getattr(owner, "get_placement", None)
        if callable(get_placement):
            def prepared_placement(displayable, *args, **kwargs):
                
                
                session.remember_text_displayable(displayable)
                try:
                    session.prepare_render(displayable)
                    return get_placement(displayable, *args, **kwargs)
                except _ZST_RENDER_ERRORS as error:
                    if not session.recover_rendering(displayable, error):
                        raise
                    return get_placement(displayable, *args, **kwargs)
            wrappers.append(("get_placement", prepared_placement))
        getstate = getattr(owner, "__getstate__", None)
        if callable(getstate):
            def source_getstate(displayable):
                state = getstate(displayable)
                if not isinstance(state, dict):
                    return state
                
                
                
                state = state.copy()
                record = session.records.get(id(displayable))
                if record is not None and record["ref"]() is displayable:
                    groups = [list(group) for group in record["groups"]]
                    if "tokens" in state:
                        state["tokens"] = groups if session.legacy else groups[0]
                state["needs_update" if session.legacy else "dirty"] = True
                return state
            wrappers.append(("__getstate__", source_getstate))
        event = getattr(owner, "event", None)
        if callable(event):
            def translated_event(displayable, *args, **kwargs):
                
                
                try:
                    session.poll()
                except Exception:
                    pass
                return event(displayable, *args, **kwargs)
            wrappers.append(("event", translated_event))

        for name, wrapper in wrappers:
            self.bindings.append((owner, name, name in vars(owner), vars(owner).get(name), wrapper))
            setattr(owner, name, wrapper)
        character = getattr(self.renpy, "character", None)
        display_say = getattr(character, "display_say", None)
        if callable(display_say):
            def translated_display_say(*args, **kwargs):
                previous_speaker = session.speaker
                session.speaker = session.literal_speaker(args[0] if args else kwargs.get("who"))
                session.say_depth += 1
                try:
                    return display_say(*args, **kwargs)
                finally:
                    session.say_depth -= 1
                    
                    
                    
                    if session.say_depth:
                        session.speaker = previous_speaker
            
            translated_display_say.__wrapped__ = display_say
            self.bindings.append((character, "display_say", "display_say" in vars(character),
                                  vars(character).get("display_say"), translated_display_say))
            character.display_say = translated_display_say

        def bind_navigation(boundary, name):
            original = getattr(boundary, name, None)
            if not callable(original):
                return

            def navigation(*args, **kwargs):
                if not session.navigation_depth:
                    try:
                        session.reset_context()
                    except Exception:
                        pass
                session.navigation_depth += 1
                try:
                    return original(*args, **kwargs)
                finally:
                    session.navigation_depth -= 1

            self.bindings.append((boundary, name, name in vars(boundary),
                                  vars(boundary).get(name), navigation))
            setattr(boundary, name, navigation)

        
        
        
        
        rollback_types = []
        for module_name in ("rollback", "python"):
            rollback_type = getattr(getattr(self.renpy, module_name, None), "RollbackLog", None)
            if rollback_type is not None and rollback_type not in rollback_types:
                rollback_types.append(rollback_type)
                for name in ("rollback", "unfreeze"):
                    bind_navigation(rollback_type, name)
        bind_navigation(getattr(self.renpy, "loadsave", None), "load")
        bind_navigation(getattr(self.renpy, "exports", None), "full_restart")
        bind_navigation(self.renpy, "full_restart")
        callbacks = getattr(self.renpy.config, "all_character_callbacks", None)
        if isinstance(callbacks, list):
            self.callback_registry = callbacks
            self.character_callback = _ZSTCharacterEventCallback(self)
            callbacks.append(self.character_callback)
        self.install_prediction()
        self.installed = True
        rendering_type = globals().get("_ZSTRenderingSession")
        if rendering_type is not None:
            rendering = rendering_type(self, self.renpy, text_module)
            try:
                if rendering.install():
                    self.rendering = rendering
                else:
                    self.rendering_failure = "This engine's native translation font adapter is unavailable."
                    rendering.close()
            except Exception as error:
                self.rendering_failure = ("Native translation font adapter initialization failed: "
                                          + _zst_string(error))[:512]
                rendering.close()
        self.poll()

    def close(self):
        if self.rendering is not None:
            self.rendering.close()
            self.rendering = None
        for owner, name, had_local, original, wrapper in reversed(self.bindings):
            if vars(owner).get(name) is wrapper:
                if had_local:
                    setattr(owner, name, original)
                else:
                    delattr(owner, name)
        if self.callback_registry is not None:
            self.callback_registry[:] = [callback for callback in self.callback_registry
                                         if callback is not self.character_callback]
        self.character_callback = None
        self.callback_registry = None
        self.installed = False
        self.bindings[:] = []
        self.records.clear()
        self.dialogue_origins.clear()
        self.pending.clear()
        self.cache.clear()
        self.page = None
        self.speaker = None
        self.say_depth = 0
        self.navigation_depth = 0
        self.original_update = None
        self.text_displayables.clear()
        self.active_renders[:] = []
        self.renpy = None


def _zs_translation_install(renpy):
    global _ZST_SESSION
    _zs_translation_close()
    temporary_root = _zst_os.environ.get("TMPDIR")
    if temporary_root and _zst_os.path.isabs(temporary_root):
        _ZST_SESSION = _ZSTTranslationSession(renpy, temporary_root)
        try:
            _ZST_SESSION.install()
        except Exception:
            _zs_translation_close()
    globals().get("_zs_screen_filter_install", lambda engine: None)(renpy)


def _zs_translation_poll():
    globals().get("_zs_screen_filter_poll", lambda: None)()
    if _ZST_SESSION is not None:
        try:
            _ZST_SESSION.poll()
        except Exception:
            
            pass


def _zs_translation_close():
    global _ZST_SESSION
    globals().get("_zs_screen_filter_close", lambda: None)()
    if _ZST_SESSION is not None:
        _ZST_SESSION.close()
        _ZST_SESSION = None
