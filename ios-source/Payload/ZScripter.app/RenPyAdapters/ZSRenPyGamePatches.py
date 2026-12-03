pass








_ZSGP_STATE = None
_ZSGP_ENABLE = 128
_ZSGP_SAFE_MODE = 64
_ZSGP_MISSING = object()


def _zsgp_bind_api(renpy, bind, owner, name, replacement, module):
    pass
    original = getattr(owner, name)
    replacement.__module__ = module
    replacement.__name__ = name
    replacement.__qualname__ = name
    aliases = []
    for namespace in (renpy, renpy.exports, renpy.store,
                      getattr(renpy, 'defaultstore', None),
                      getattr(renpy, 'minstore', None)):
        if namespace is None or namespace is owner:
            continue
        for key, value in list(vars(namespace).items()):
            if value is original:
                aliases.append((namespace, key))
    bind(owner, name, replacement)
    for namespace, key in aliases:
        bind(namespace, key, replacement)


def _zsgp_katawa_save_kind(slot, extra_info=''):
    
    
    if not isinstance(slot, str) or not slot or len(slot) > 512:
        return None
    if slot.isascii() and slot.isdecimal():
        if int(slot) >= 2:
            return 'manual'
        if isinstance(extra_info, str) and extra_info.endswith('#AUTO_D'):
            return 'automatic'
        return None
    for prefix, kind in (('auto-', 'automatic'), ('quick-', 'quick')):
        suffix = slot[len(prefix):] if slot.startswith(prefix) else ''
        if suffix and suffix.isascii() and suffix.isdecimal():
            return kind
    return None


def _zsgp_katawa_save_classifications(renpy):
    pass
    import json
    import os
    import tempfile
    import zipfile
    root = getattr(renpy.config, 'savedir', None)
    if not root or not os.path.isdir(root) or os.path.islink(root):
        return
    path = os.path.join(root, '.zscripter-save-classification-v2.json')
    temporary = None
    try:
        slots = {}
        if os.path.lexists(path):
            if os.path.islink(path) or not os.path.isfile(path):
                return
            with open(path, 'rb') as source:
                raw = source.read(512 * 1024 + 1)
            if len(raw) > 512 * 1024:
                return
            ledger = json.loads(raw.decode('utf-8'))
            if not isinstance(ledger, dict) or ledger.get('schemaVersion') != 2:
                return
            slots = ledger.get('slotKinds')
            if not isinstance(slots, dict) or any(
                    not isinstance(key, str) or not key or len(key.encode('utf-8')) > 512
                    or '/' in key or '\\' in key
                    or kind not in ('manual', 'quick', 'automatic')
                    for key, kind in slots.items()):
                return
        original = dict(slots)
        for filename in os.listdir(root):
            if not filename.endswith('-LT1.save'):
                continue
            slot = filename[:-len('-LT1.save')]
            save_path = os.path.join(root, filename)
            if os.path.islink(save_path) or not os.path.isfile(save_path):
                continue
            extra_info = ''
            
            
            if slot in ('0', '1'):
                try:
                    with zipfile.ZipFile(save_path) as archive:
                        entry = archive.getinfo('extra_info')
                        if entry.file_size > 4096:
                            continue
                        extra_info = archive.read(entry).decode('utf-8')
                except (KeyError, ValueError, UnicodeError, RuntimeError,
                        NotImplementedError, zipfile.BadZipFile):
                    continue
            kind = _zsgp_katawa_save_kind(slot, extra_info)
            if kind is not None:
                slots[slot] = kind
        if slots == original or len(slots) > 50000:
            return
        raw = json.dumps({'schemaVersion': 2, 'slotKinds': slots}).encode('utf-8')
        if len(raw) > 512 * 1024:
            return
        descriptor, temporary = tempfile.mkstemp(prefix='.zs-katawa-classification-', dir=root)
        with os.fdopen(descriptor, 'wb') as output:
            output.write(raw)
        os.replace(temporary, path)
        temporary = None
    except (IOError, OSError, ValueError, TypeError):
        
        
        pass
    finally:
        if temporary is not None:
            try:
                os.unlink(temporary)
            except OSError:
                pass


def _zsgp_katawa_shoujo_hd(renpy, bind):
    pass
    config = renpy.config
    for name, value in (
        ('controller_first_repeat_special', {}),
        ('controller_first_repeat_special_cond', {}),
        ('autosave_block_callback', None),
    ):
        if name not in vars(config):
            bind(config, name, value)

    
    
    
    if 'name_only' not in vars(renpy.store):
        bind(renpy.store, 'name_only', renpy.store.adv)

    
    
    
    def notify(message, *args, **kwargs):
        return config.notify(message, *args, **kwargs)

    _zsgp_bind_api(renpy, bind, renpy.exports, 'notify', notify, 'renpy.exports')

    pad_event = renpy.display.controller.PadEvent
    original_event = pad_event.event

    def event(self, state):
        result = original_event(self, state)
        if (not renpy.store.suppress_overlay
                and self.control in config.controller_first_repeat_special):
            condition = config.controller_first_repeat_special_cond.get(self.control)
            if condition is None or eval(condition, vars(renpy.display.controller)):
                self.repeat_time += config.controller_first_repeat_special[self.control]
        return result

    bind(pad_event, 'event', event)

    loadsave = renpy.loadsave
    original_save = loadsave.save

    def save(*args, **kwargs):
        result = original_save(*args, **kwargs)
        _zsgp_katawa_save_classifications(renpy)
        return result

    _zsgp_bind_api(renpy, bind, loadsave, 'save', save, 'renpy.loadsave')
    
    _zsgp_katawa_save_classifications(renpy)
    original_autosave = loadsave.force_autosave

    def force_autosave(take_screenshot=False, block=False):
        
        
        
        if (block and config.has_autosave and not renpy.game.after_rollback
                and not renpy.exports.in_rollback() and renpy.store._autosave
                and loadsave.autosave_not_running.is_set()
                and not renpy.store.main_menu and not renpy.store._in_replay):
            renpy.exports.run(config.autosave_block_callback)
        return original_autosave(take_screenshot, block)

    _zsgp_bind_api(renpy, bind, loadsave, 'force_autosave', force_autosave, 'renpy.loadsave')

    
    
    preferences = renpy.preferences
    if not any(p.name == 'slanguage' for p in preferences.all_preferences):
        bind(preferences, 'all_preferences', list(preferences.all_preferences))
        preferences.Preference('slanguage', None, (str, type(None)))
        bind(preferences.Preferences, '__version__', preferences.Preferences.__version__ + 1)

    original_prefixes = renpy.loader.get_prefixes

    def get_prefixes(tl=True, directory=None):
        language = getattr(renpy.game.preferences, 'slanguage', None)
        if not tl or not language:
            return original_prefixes(tl=tl, directory=directory)
        result = []
        for prefix in config.search_prefixes:
            result.extend((config.tl_directory + '/' + language + '/' + prefix, prefix))
        if directory is not None:
            result.extend((config.tl_directory + '/' + language + '/' + directory + '/', directory + '/'))
        return result

    bind(renpy.loader, 'get_prefixes', get_prefixes)
    translation = renpy.translation
    original_translate = translation.translate_string

    def translate_string(s, language=translation.Default):
        if language is translation.Default:
            language = (getattr(renpy.game.preferences, 'slanguage', None)
                        or renpy.game.preferences.language)
        return original_translate(s, language=language)

    _zsgp_bind_api(renpy, bind, translation, 'translate_string', translate_string, 'renpy.translation')

    
    
    
    imagemap = renpy.display.imagemap.ImageMapCache
    original_hash = imagemap.image_file_hash

    def image_file_hash(self):
        value = original_hash(self)
        language = getattr(renpy.game.preferences, 'slanguage', None)
        if language:
            import zlib
            value = zlib.crc32((str(value) + ':' + language).encode('utf-8')) & 0x7fffffff
        return value

    bind(imagemap, 'image_file_hash', image_file_hash)

    anim = renpy.display.anim
    original_filmstrip = anim.Filmstrip

    def Filmstrip(image, framesize, gridsize, delay, frames=None, loop=True, old=False, **properties):
        if not old:
            return original_filmstrip(image, framesize, gridsize, delay,
                                      frames=frames, loop=loop, **properties)
        width, height = framesize
        columns, rows = gridsize
        if frames is None:
            frames = columns * rows
        args = []
        count = 0
        for row in range(rows):
            for column in range(columns):
                args.extend((renpy.display.im.Crop(image, column * width,
                                                  row * height, width, height), delay))
                count += 1
                if count == frames:
                    break
            if count == frames:
                break
        if not loop:
            args.pop()
        return anim.Animation(*args, **properties)

    _zsgp_bind_api(renpy, bind, anim, 'Filmstrip', Filmstrip, 'renpy.display.anim')





_ZSGP_DESIRIUM_MOBILE_BRANCH = (
    'if renpy.android or renpy.ios:',
    'IS_4K_BUILD = False',
    'ASSET_PATH = "assets_lite/"',
)
_ZSGP_DESIRIUM_PC_PROBE = 'IS_4K_BUILD = renpy.loadable("assets/4k.txt")'


def _zsgp_file_names(renpy):
    pass





    listdirfiles = renpy.loader.listdirfiles
    code = getattr(listdirfiles, '__code__', getattr(listdirfiles, 'func_code', None))
    bound = getattr(listdirfiles, '__self__', None) is not None
    if code is not None and code.co_argcount - bound == 0 and not code.co_flags & 0x04:
        files = listdirfiles()
    else:
        files = listdirfiles(False)
    return set(name.replace('\\', '/') for _, name in files)


def _zsgp_desirium_pc_package(renpy):
    pass
    names = _zsgp_file_names(renpy)
    return ('assets/4k.txt' in names
            and any(name.startswith('assets/') and name != 'assets/4k.txt' for name in names)
            and not any(name.startswith('assets_lite/') for name in names))


def _zsgp_desirium_asset_block(node):
    for statement in getattr(node, 'block', None) or ():
        source = getattr(getattr(statement, 'code', None), 'source', None)
        if not hasattr(source, 'splitlines'):
            continue
        lines = [line.strip().replace("'", '"') for line in source.splitlines() if line.strip()]
        if _ZSGP_DESIRIUM_PC_PROBE not in lines:
            continue
        branch = list(_ZSGP_DESIRIUM_MOBILE_BRANCH)
        if any(lines[index:index + len(branch)] == branch for index in range(len(lines))):
            return True
    return False


def _zsgp_after_init_block(renpy, bind, after):
    pass







    init_type = renpy.ast.Init
    original_execute = vars(init_type).get('execute_init')
    if original_execute is not None:
        def execute_init(node):
            result = original_execute(node)
            after(node)
            return result

        bind(init_type, 'execute_init', execute_init)
        return
    blocks = {}
    original_get_init = init_type.get_init

    def get_init(node):
        result = original_get_init(node)
        if node.block:
            blocks[id(node.block[0])] = node
        return result

    context_type = renpy.execution.Context
    original_run = context_type.run

    def run(context, node=None, *args, **kwargs):
        result = original_run(context, node, *args, **kwargs)
        init = blocks.get(id(node)) if node is not None else None
        if init is not None and init.block[0] is node:
            after(init)
        return result

    bind(init_type, 'get_init', get_init)
    bind(context_type, 'run', run)


def _zsgp_ddlc_android_archives(renpy, bind):
    pass







    def after(node):
        for name in ('audio', 'images', 'fonts'):
            if name not in renpy.config.archives:
                renpy.config.archives.append(name)

    _zsgp_after_init_block(renpy, bind, after)


_ZSGP_DDLC_TEAR_ARGUMENTS = ('self', 'number', 'offtimeMult', 'ontimeMult',
                             'offsetMin', 'offsetMax', 'srf')
_ZSGP_DDLC_TEAR_NAMES = frozenset(('get_physical_size', 'screenshot_srf', 'TearPiece',
                                   'randint', 'pieces'))


def _zsgp_ddlc_tear_class(renpy):
    pass
    import sys
    if sys.version_info[0] < 3:
        return None
    tear = getattr(renpy.store, 'Tear', None)
    code = getattr(vars(tear).get('__init__') if isinstance(tear, type) else None,
                   '__code__', None)
    if (code is None
            or code.co_varnames[:len(_ZSGP_DDLC_TEAR_ARGUMENTS)] != _ZSGP_DDLC_TEAR_ARGUMENTS
            or not _ZSGP_DDLC_TEAR_NAMES.issubset(code.co_names)):
        return None
    return tear


def _zsgp_ddlc_screen_tear(renpy, bind):
    pass









    tear = _zsgp_ddlc_tear_class(renpy)
    names = tear.__init__.__globals__

    def __init__(self, number, offtimeMult, ontimeMult, offsetMin, offsetMax, srf=None):
        super(tear, self).__init__()
        self.width, self.height = names['renpy'].get_physical_size()
        if float(self.width) / float(self.height) > 16.0 / 9.0:
            self.width = self.height * 16 // 9
        else:
            self.height = self.width * 9 // 16
        self.number = number
        self.srf = srf if srf else names['screenshot_srf']()
        self.pieces = []
        tearpoints = [0, self.height]
        for _ in range(number):
            tearpoints.append(names['random'].randint(10, self.height - 10))
        tearpoints.sort()
        for index in range(number + 1):
            self.pieces.append(names['TearPiece'](
                tearpoints[index], tearpoints[index + 1],
                offtimeMult, ontimeMult, offsetMin, offsetMax))

    bind(tear, '__init__', __init__)


def _zsgp_is_mobile_host(renpy):
    return bool(getattr(renpy, 'ios', False) or getattr(renpy, 'android', False))


_ZSGP_DDLC_ROOT_FILES = frozenset((
    'hxppy thxughts.png',
    'CAN YOU HEAR ME.txt',
    'iiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiii.txt',
))


def _zsgp_ddlc_sandbox_files(renpy, bind):
    pass
    import errno
    import os
    import sys

    builtins_mod = __import__('__builtin__' if sys.version_info[0] < 3 else 'builtins')
    try:
        str_types = (basestring,)
    except NameError:
        str_types = (str,)

    original_open = builtins_mod.open
    original_remove = os.remove
    original_load = renpy.loader.load

    def state_root():
        savedir = getattr(getattr(renpy, 'config', None), 'savedir', None)
        if not savedir:
            return None
        return os.path.join(savedir, '_zs_ddlc_basedir')

    def safe_leaf(segment):
        return bool(segment and '/' not in segment and segment not in ('.', '..'))

    def normalize_rel(rel):
        rel = rel.lstrip('/')
        if rel == 'game/firstrun':
            return rel
        if rel.startswith('characters/') and safe_leaf(rel[len('characters/'):]):
            return rel
        if rel in _ZSGP_DDLC_ROOT_FILES:
            return rel
        return None

    cached_basedir = [None, ()]

    def ddlc_rel_path(path):
        if not isinstance(path, str_types):
            return None
        basedir = getattr(getattr(renpy, 'config', None), 'basedir', None)
        if not basedir:
            return None
        if cached_basedir[0] != basedir:
            bases = []
            for base in (basedir, os.path.realpath(basedir)):
                norm_base = base.replace('\\', '/').rstrip('/')
                if norm_base and norm_base not in bases:
                    bases.append(norm_base)
            cached_basedir[0] = basedir
            cached_basedir[1] = tuple(bases)
        norm_input = os.path.abspath(path).replace('\\', '/')
        for norm_base in cached_basedir[1]:
            if norm_input.startswith(norm_base + '/'):
                return normalize_rel(norm_input[len(norm_base) + 1:])
        return None

    def ddlc_loader_rel_path(name):
        if not isinstance(name, str_types):
            return None
        norm = name.replace('\\', '/')
        while norm.startswith('./'):
            norm = norm[2:]
        if norm in ('firstrun', 'game/firstrun'):
            return 'game/firstrun'
        if norm.startswith('../characters/'):
            leaf = norm[len('../characters/'):]
            if safe_leaf(leaf):
                return 'characters/' + leaf
        return ddlc_rel_path(name)

    def tombstone_path(root, rel):
        if not rel.startswith('characters/'):
            return None
        leaf = rel[len('characters/'):]
        return os.path.join(root, 'characters', '.deleted_' + leaf)

    def ensure_parent(path):
        parent = os.path.dirname(path)
        if parent and not os.path.isdir(parent):
            try:
                os.makedirs(parent)
            except OSError as err:
                if err.errno != errno.EEXIST:
                    raise

    def ddlc_open(name, *args, **kwargs):
        rel = ddlc_rel_path(name)
        if rel is not None:
            root = state_root()
            if root is not None:
                mode = kwargs.get('mode', args[0] if args else 'r')
                is_write = any(ch in str(mode) for ch in ('w', 'a', 'x', '+'))
                target = os.path.join(root, rel)
                tomb = tombstone_path(root, rel)
                if is_write:
                    ensure_parent(target)
                    if tomb and os.path.exists(tomb):
                        original_remove(tomb)
                    return original_open(target, *args, **kwargs)
                if tomb and os.path.exists(tomb):
                    raise IOError(errno.ENOENT, 'No such file or directory', name)
                if os.path.exists(target):
                    return original_open(target, *args, **kwargs)
        return original_open(name, *args, **kwargs)

    def ddlc_remove(path, *args, **kwargs):
        rel = ddlc_rel_path(path)
        if rel is not None:
            root = state_root()
            if root is not None:
                target = os.path.join(root, rel)
                tomb = tombstone_path(root, rel)
                if os.path.exists(target):
                    original_remove(target)
                if tomb:
                    ensure_parent(tomb)
                    handle = original_open(tomb, 'wb')
                    handle.close()
                return None
        return original_remove(path, *args, **kwargs)

    def ddlc_load(name, *args, **kwargs):
        rel = ddlc_loader_rel_path(name)
        if rel is not None:
            root = state_root()
            if root is not None:
                target = os.path.join(root, rel)
                tomb = tombstone_path(root, rel)
                if tomb and os.path.exists(tomb):
                    raise IOError(errno.ENOENT, 'No such file or directory', name)
                if os.path.exists(target):
                    return original_open(target, 'rb')
        return original_load(name, *args, **kwargs)

    bind(builtins_mod, 'open', ddlc_open)
    bind(os, 'remove', ddlc_remove)
    bind(renpy.loader, 'load', ddlc_load)


def _zsgp_desirium_pc(renpy, bind):
    pass
    def after(node):
        
        
        
        
        
        if (_zsgp_is_mobile_host(renpy) and getattr(renpy.store, 'ASSET_PATH', None) == 'assets_lite/'
                and _zsgp_desirium_asset_block(node)):
            prefixes = [prefix for prefix in renpy.config.search_prefixes
                        if prefix not in ('assets_lite/', 'assets/')]
            bind(renpy.config, 'search_prefixes', ['assets/'] + prefixes)
            bind(renpy.store, 'ASSET_PATH', 'assets/')
            bind(renpy.store, 'IS_4K_BUILD', True)

    _zsgp_after_init_block(renpy, bind, after)


def _zsgp_pastry_atl_3tuples(renpy, bind):
    pass


    raw = getattr(getattr(renpy, 'atl', None), 'RawMultipurpose', None)
    if raw is None:
        return
    original_compile = getattr(raw, 'compile', None)
    original_mark_constant = getattr(raw, 'mark_constant', None)
    if not callable(original_compile) or not callable(original_mark_constant):
        return

    def normalize(statement):
        def pairs(entries):
            if not entries or not any(isinstance(entry, tuple) and len(entry) == 3 for entry in entries):
                return entries
            result = []
            for entry in entries:
                if isinstance(entry, tuple) and len(entry) == 3:
                    name, expression, sign = entry
                    if sign == -1:
                        expr_text = str(expression).strip()
                        expression = ('-' + expr_text) if not expr_text.startswith('-') else expr_text
                    result.append((name, expression))
                else:
                    result.append(entry)
            return result
        statement.properties = pairs(statement.properties)
        statement.splines = pairs(statement.splines)

    def compile_statement(self, ctx):
        normalize(self)
        return original_compile(self, ctx)

    def mark_constant(self, analysis):
        normalize(self)
        return original_mark_constant(self, analysis)

    bind(raw, 'compile', compile_statement)
    bind(raw, 'mark_constant', mark_constant)


def _zsgp_adventurer_trainer(renpy, bind):
    pass
    import copy

    def is_loot_move(loc):
        return (loc[1] == 65 and
                loc[0].replace('\\', '/').endswith(
                    '/scripts/adventuring/loot_popup.rpy'))

    lexer = renpy.lexer.Lexer
    original_advance = lexer.advance

    def advance(self, *args, **kwargs):
        result = original_advance(self, *args, **kwargs)
        if (is_loot_move(self.get_location()) and
                self.text.strip() == 'easein 0.5 yoffset-=110'):
            
            
            self.text = self.text.replace('yoffset-=110', 'yoffset -110')
        
        
        menu_lines = (('/scripts/library.rpy', 217),
                      ('/scripts/mansion.rpy', 836),
                      ('/scripts/adventuring/quests/rescue_steph_quest.rpy', 226))
        if (any(self.number == line and self.filename.replace('\\', '/').endswith(path)
                for path, line in menu_lines) and
                self.text.lstrip().startswith('"') and ' always_visible if ' in self.text):
            self.text = self.text.replace('"', '"al!_', 1).replace(' always_visible if ', ' if ', 1)
        return result

    interpolation = renpy.atl.Interpolation
    original_execute = interpolation.execute

    def execute(self, trans, st, state, events):
        if (is_loot_move(self.loc) and self.warper == 'easein' and
                self.duration == 0.5 and self.properties == [('yoffset', -110)] and
                (state is None or len(state) != 6)):
            
            
            
            relative = copy.copy(self)
            relative.properties = [('yoffset', (trans.state.yoffset or 0) - 110)]
            return original_execute(relative, trans, st, state, events)
        return original_execute(self, trans, st, state, events)

    bind(lexer, 'advance', advance)
    bind(interpolation, 'execute', execute)

    
    
    
    
    raw = renpy.atl.RawMultipurpose

    def normalize(statement):
        def pairs(entries, spline=False):
            result = []
            for entry in entries:
                if len(entry) == 2:
                    result.append(entry)
                    continue
                name, expression, sign = entry
                if sign is not None:
                    if (not spline and is_loot_move(statement.loc) and
                            name == 'yoffset' and sign == -1 and str(expression) == '110'):
                        expression = '-110'
                    else:
                        raise ValueError('Unsupported relative ATL command in Adventurer Trainer')
                result.append((name, expression))
            return result
        properties = pairs(statement.properties)
        splines = pairs(statement.splines, spline=True)
        statement.properties = properties
        statement.splines = splines

    original_compile = raw.compile
    original_mark_constant = raw.mark_constant

    def compile_statement(self, ctx):
        normalize(self)
        return original_compile(self, ctx)

    def mark_constant(self, analysis):
        normalize(self)
        return original_mark_constant(self, analysis)

    bind(raw, 'compile', compile_statement)
    bind(raw, 'mark_constant', mark_constant)

    exports = renpy.exports
    original_menu = exports.menu

    def menu(items, set_expr, args=None, kwargs=None, item_arguments=None):
        if not any(label.startswith('al!_') for label, condition, value in items):
            return original_menu(items, set_expr, args, kwargs, item_arguments)
        return _zsgp_adventurer_menu(renpy, items, set_expr, args, kwargs, item_arguments)

    _zsgp_bind_api(renpy, bind, exports, 'menu', menu, 'renpy.exports')

    original_movie = exports.movie_cutscene

    def movie_cutscene(filename, delay=None, loops=0, stop_music=True, end_image=None):
        result = original_movie(filename, delay, loops, stop_music)
        if end_image is not None:
            exports.show(name=end_image, layer='master')
        return result

    _zsgp_bind_api(renpy, bind, exports, 'movie_cutscene', movie_cutscene, 'renpy.exports')


























def _zsgp_adventurer_menu(renpy, items, set_expr, args, kwargs, item_arguments):
    pass




    exports = renpy.exports
    args = args or ()
    kwargs = kwargs or {}
    nvl = kwargs.pop('nvl', False)
    if renpy.config.menu_arguments_callback is not None:
        args, kwargs = renpy.config.menu_arguments_callback(*args, **kwargs)

    def substitute(label):
        return label % exports.tag_quoting_dict if renpy.config.old_substitutions else label

    if item_arguments is None:
        item_arguments = [((), {})] * len(items)
    menuset = renpy.python.py_eval(set_expr) if set_expr else None
    if menuset is not None:
        filtered = [(item, arguments) for item, arguments in zip(items, item_arguments)
                    if item[0] not in menuset]
        items = [item for item, arguments in filtered]
        item_arguments = [arguments for item, arguments in filtered]

    if renpy.config.menu_actions:
        location = renpy.game.context().current
        new_items = []
        for (label, condition, value), (item_args, item_kwargs) in zip(items, item_arguments):
            label = substitute(label)
            condition = renpy.python.py_eval(condition)
            if not renpy.config.menu_include_disabled and not condition and not label.startswith('al!_'):
                continue
            if label.startswith('al!_'):
                label = label[4:]
            action = (renpy.ui.ChoiceReturn(label, value, location, sensitive=condition,
                                          args=item_args, kwargs=item_kwargs)
                      if value is not None else None)
            new_items.append((label, action))
    else:
        
        new_items = [(substitute(label), value) for label, condition, value in items
                     if renpy.python.py_eval(condition)]
    if not any(value is not None for label, value in new_items):
        return None
    old_args, old_kwargs = exports.menu_args, exports.menu_kwargs
    try:
        exports.menu_args, exports.menu_kwargs = args, kwargs
        result = (renpy.store.nvl_menu if nvl else renpy.store.menu)(new_items)
    finally:
        exports.menu_args, exports.menu_kwargs = old_args, old_kwargs
    if menuset is not None and result is not None:
        for label, condition, value in items:
            if value == result:
                if hasattr(menuset, 'append'):
                    menuset.append(label)
                else:
                    menuset.add(label)
    return result


def _zsgp_goodluke_settings_fonts(renpy, bind):
    pass
    font = renpy.text.font
    original_get_font = font.get_font

    def get_font(fn, size, *args, **kwargs):
        
        
        
        
        
        if type(fn) is str and fn in ('fonts/Dongle-Bold.ttf', 'fonts/Dongle-Regular.ttf'):
            localized = renpy.store.atlas_i18n_font(fn)
            if localized != fn:
                fn = localized
                size = renpy.store.atlas_i18n_size(size)
        return original_get_font(fn, size, *args, **kwargs)

    bind(font, 'get_font', get_font)


def _zsgp_shadow_island(renpy, bind):
    
    
    original_info = renpy.exports.get_renderer_info

    def renderer_info(*args, **kwargs):
        interface = getattr(renpy.display, 'interface', None)
        if (renpy.display.draw is None and interface is not None
                and not renpy.game.context().init_phase):
            interface.start()
        return original_info(*args, **kwargs)

    bind(renpy.exports, 'get_renderer_info', renderer_info)

    
    
    
    import pygame_sdl2 as pygame
    original_post = pygame.event.post

    def post(event):
        if event.type == pygame.MOUSEMOTION and not hasattr(event, 'rel'):
            event.rel = (0, 0)
        return original_post(event)

    bind(pygame.event, 'post', post)

    
    
    
    
    def keeptextureornot():
        renpy.keeptexture_internal = bool(
            getattr(renpy.store, '_iwillkeeptexture', False))

    bind(renpy.display.im.cache, 'keeptextureornot', keeptextureornot)


def _zsgp_shadow_island_build(renpy):
    try:
        source = renpy.loader.load('splashscreen.rpy')
        try:
            return b'renpy.display.im.cache.keeptextureornot' in source.read()
        finally:
            source.close()
    except (IOError, OSError):
        return False


def _zsgp_honglou_collection_offline(renpy, bind):
    pass
    import os
    init_type = renpy.ast.Init
    original_init = init_type.execute_init

    def execute_init(node):
        
        
        
        
        
        if (node.filename.replace('\\', '/') != 'game/offline.rpy'
                or node.linenumber != 1 or node.priority != -8):
            return original_init(node)
        basedir = renpy.config.basedir
        home = os.environ.get('HOME')
        
        
        
        local = os.path.join(basedir, 'offline_assets')
        receipt = os.path.join(local, 'installed.json')
        unpacked = os.path.join(local, 'manifest.json')
        manual = os.path.isfile(receipt) or os.path.isfile(unpacked)
        previous = os.environ.get('HL_OFFLINE_ROOT')
        if home and not manual:
            
            
            
            os.environ['HL_OFFLINE_ROOT'] = os.path.join(home, 'hl_offline')
        try:
            result = original_init(node)
        finally:
            if previous is None:
                os.environ.pop('HL_OFFLINE_ROOT', None)
            else:
                os.environ['HL_OFFLINE_ROOT'] = previous
        ui = getattr(renpy.store, 'hl_offline_ui', None)
        store = getattr(renpy.store, 'hl_offline_store', None)
        catalog = getattr(renpy.store, 'hl_offline_catalog', None)
        if ui is None or store is None or catalog is None:
            return result
        if not os.path.isfile(receipt) and os.path.isfile(unpacked):
            _zsgp_honglou_adopt_unpacked_pack(store, catalog, unpacked, receipt)
        
        
        
        
        
        original_import = store.import_zip

        def import_zip(path, cancel=None, progress=None, free_bytes=None,
                       checkpoint=None, publish=True):
            if free_bytes is None:
                free_bytes = 1 << 62
            return original_import(path, cancel, progress, free_bytes, checkpoint, publish)

        store.import_zip = import_zip
        
        
        archive = catalog.get('archive_name', 'HongLou-Collection-data-v6.zip')
        ui.path = os.path.join(basedir, archive)
        
        
        
        
        
        if not store.complete and not store.startup_error:
            if os.path.isfile(ui.path):
                ui.status = (u'\u5df2\u5728\u6e38\u620f\u6587\u4ef6\u5939\u4e2d\u627e\u5230 %s\uff0c'
                             u'\u70b9\u201c\u5bfc\u5165\u7edf\u4e00\u6570\u636e\u5305\u201d'
                             u'\u5f00\u59cb\u5bfc\u5165\u3002' % archive)
            elif getattr(renpy, 'android', False):
                ui.status = (u'\u8bf7\u7528\u6587\u4ef6\u7ba1\u7406\u5668\u5c06 %s \u653e\u5165 '
                             u'ZScripter \u4e2d\u672c\u6e38\u620f\u7684\u6587\u4ef6\u5939\uff0c'
                             u'\u7136\u540e\u91cd\u65b0\u6253\u5f00\u6e38\u620f\u5e76\u70b9'
                             u'\u201c\u5bfc\u5165\u7edf\u4e00\u6570\u636e\u5305\u201d\u3002'
                             u'\u5bfc\u5165\u5b8c\u6210\u540e\u53ef\u5220\u9664\u8be5ZIP\u3002' % archive)
            else:
                ui.status = (u'\u8bf7\u7528\u201c\u6587\u4ef6\u201dApp\u5c06 %s \u653e\u5165 '
                             u'ZScripter \u203a Games \u4e2d\u672c\u6e38\u620f\u7684\u6587\u4ef6\u5939\uff0c'
                             u'\u7136\u540e\u91cd\u65b0\u6253\u5f00\u6e38\u620f\u5e76\u70b9'
                             u'\u201c\u5bfc\u5165\u7edf\u4e00\u6570\u636e\u5305\u201d\u3002'
                             u'\u5bfc\u5165\u5b8c\u6210\u540e\u53ef\u5220\u9664\u8be5ZIP\u3002' % archive)
        return result

    bind(init_type, 'execute_init', execute_init)


_ZSGP_OUR_LIFE_DLC = (
    
    ('has_wedding_dlc', 18,
     ('DLC_Wedding/wedding_popup.rpy', 586, '6513c7394f670a8abeed6a6aaa0577391ff3129778f7a63c160e6243c793c46f')),
    ('has_derek_dlc', 216,
     ('DLC_Derek/s2_intro3_derek.rpy', 13139, '9da5fdd8d46d7b7f7bf9413bc2f8cf913045c3d4b803027d6b0cf5fcba113a75')),
    ('has_baxter_dlc', 236,
     ('DLC_Baxter/screens_relationship_baxter.rpy', 8418, '8ab2d44afe43984b995e7a09d746899654b9871cc4a6b64a6a5e2797fadde409')),
)


def _zsgp_init_location(node):
    pass





    name = node.filename.replace('\\', '/')
    if name.startswith('game/'):
        name = name[len('game/'):]
    if name.endswith('.rpyc'):
        name = name[:-1]
    return name, node.linenumber


def _zsgp_our_life_pc_dlc(renpy, bind):
    pass
    
    
    
    
    
    
    present = dict(((source[0], line), flag) for flag, line, source in _ZSGP_OUR_LIFE_DLC
                   if _zsgp_matches_requirements(renpy, {'files': (source,)}))
    flags = [flag for flag, _, _ in _ZSGP_OUR_LIFE_DLC]

    def after(node):
        if not renpy.mobile:
            return
        location = _zsgp_init_location(node)
        
        
        persistent = renpy.store.persistent
        if location == ('screens.rpy', 1036) and node.priority == -100:
            
            for flag in flags:
                setattr(persistent, flag, False)
        elif location in present and node.priority == 99:
            setattr(persistent, present[location], True)

    _zsgp_after_init_block(renpy, bind, after)



_ZSGP_PY2_TEXT_COMPILE_RELEASES = (
    '7.7.0.24012702', '7.7.1.24030407', '7.8.2.24090902', '7.8.4.24120703',
    '7.8.5.25022704', '7.8.6.25022803', '7.8.7.25031702',
)


def _zsgp_game_modules(renpy):
    pass
    return any(name.endswith('.py') for name in _zsgp_file_names(renpy))


def _zsgp_module_coding_line(renpy, bind):
    pass









    import sys
    importer = renpy.loader.RenpyImporter
    original = importer.load_module

    def load_module(self, fullname, mode='full'):
        try:
            return original(self, fullname, mode)
        except SyntaxError as error:
            if mode not in ('full', 'get_code') or 'encoding declaration' not in str(error):
                raise
        filename = self.translate(fullname, self.prefix)
        source = renpy.loader.load(filename)
        try:
            data = source.read()
        finally:
            source.close()
        code = compile(data, filename, 'exec', renpy.python.old_compile_flags, 1)
        if mode == 'get_code':
            return code
        
        module = sys.modules[fullname]
        exec(code, module.__dict__)
        return sys.modules[fullname]

    bind(importer, 'load_module', load_module)


def _zsgp_summertime_package(renpy):
    pass
    importer = getattr(getattr(renpy, 'importer', None), 'RenpyImporter', None)
    importer = importer or getattr(renpy.loader, 'RenpyImporter', None)
    names = _zsgp_file_names(renpy)
    return (callable(getattr(importer, 'find_spec', None))
            and 'saga/__init__.pyc' in names and 'saga/__init__.py' not in names)


class _ZSGPBytecodeLoader(object):
    pass

    def __init__(self, renpy, path):
        self.renpy = renpy
        self.path = path

    def create_module(self, spec):
        return None

    def exec_module(self, module):
        import marshal
        source = self.renpy.loader.load(self.path, tl=False)
        try:
            data = source.read()
        finally:
            source.close()
        exec(marshal.loads(memoryview(data)[16:]), module.__dict__)


def _zsgp_summertime_engine(renpy, bind):
    pass







    import importlib.machinery
    import importlib.util
    importer = getattr(getattr(renpy, 'importer', None), 'RenpyImporter', None)
    importer = importer or renpy.loader.RenpyImporter
    original_find_spec = importer.find_spec
    files = []

    def find_spec(self, fullname, path=None, target=None):
        spec = original_find_spec(self, fullname, path, target)
        if spec is not None:
            return spec
        if not files:
            files.append(_zsgp_file_names(renpy))
        prefixes = getattr(self, 'prefixes', None)
        if prefixes is None:
            prefixes = [getattr(self, 'prefix', '')]
        base = fullname.replace('.', '/')
        for prefix in prefixes:
            for name, package in ((base + '/__init__.pyc', True), (base + '.pyc', False)):
                name = prefix + name
                if name not in files[0]:
                    continue
                source = renpy.loader.load(name, tl=False)
                try:
                    magic = source.read(4)
                finally:
                    source.close()
                if magic != importlib.util.MAGIC_NUMBER:
                    return None
                spec = importlib.machinery.ModuleSpec(
                    fullname, _ZSGPBytecodeLoader(renpy, name),
                    origin='$game/' + name, is_package=package)
                spec.has_location = True
                if package:
                    spec.submodule_search_locations = ['$game/' + name.rpartition('/')[0]]
                return spec
        return None

    bind(importer, 'find_spec', find_spec)

    image_type = renpy.display.im.Image
    original_init = image_type.__init__

    def __init__(self, filename, *args, **properties):
        if not isinstance(filename, str) or '@' not in filename:
            return original_init(self, filename, *args, **properties)
        original_init(self, filename.replace('@', '_'), *args, **properties)
        self.filename = filename
        self.identity = (self.identity[0], filename) + tuple(self.identity[2:])

    bind(image_type, '__init__', __init__)



_ZSGP_CHESS_VALUES = (0, 100, 320, 330, 500, 900, 0)
_ZSGP_CHESS_MATE = 100000


def _zsgp_chess_engine_module(renpy=None):
    pass
    import sys
    engine = sys.modules.get('chess.engine')
    simple = getattr(engine, 'SimpleEngine', None)
    if simple is None or not callable(getattr(simple, 'popen_uci', None)):
        return None
    return engine


def _zsgp_chess_score(chess, board):
    pass
    score = 0
    for square, piece in board.piece_map().items():
        value = _ZSGP_CHESS_VALUES[piece.piece_type]
        if piece.piece_type <= 3:
            value += 14 - abs(2 * chess.square_file(square) - 7) - abs(2 * chess.square_rank(square) - 7)
        score += value if piece.color == board.turn else -value
    return score


def _zsgp_chess_search(chess, board, depth, alpha, beta):
    if depth == 0:
        return _zsgp_chess_score(chess, board)
    moves = sorted(board.legal_moves, key=board.is_capture, reverse=True)
    if not moves:
        return -_ZSGP_CHESS_MATE if board.is_check() else 0
    for move in moves:
        board.push(move)
        score = -_zsgp_chess_search(chess, board, depth - 1, -beta, -alpha)
        board.pop()
        if score >= beta:
            return score
        alpha = max(alpha, score)
    return alpha


class _ZSGPChessEngine(object):
    pass





    def __init__(self, chess, engine):
        self.chess = chess
        self.engine = engine

    def play(self, board, limit=None, *args, **kwargs):
        board = board.copy()
        depth = max(1, min(getattr(limit, 'depth', None) or 2, 2))
        best = None
        alpha = -2 * _ZSGP_CHESS_MATE
        for move in sorted(board.legal_moves, key=board.is_capture, reverse=True):
            board.push(move)
            score = -_zsgp_chess_search(self.chess, board, depth - 1, -2 * _ZSGP_CHESS_MATE, -alpha)
            board.pop()
            if best is None or score > alpha:
                best, alpha = move, score
        return self.engine.PlayResult(best, None)

    def configure(self, *args, **kwargs):
        pass

    def ping(self):
        pass

    def quit(self):
        pass

    def close(self):
        pass

    def __enter__(self):
        return self

    def __exit__(self, *args):
        self.quit()


def _zsgp_chess_in_process_engine(renpy, bind):
    pass






    import sys
    engine = _zsgp_chess_engine_module()
    chess = sys.modules['chess']
    simple = engine.SimpleEngine

    def popen_uci(command, *args, **kwargs):
        return _ZSGPChessEngine(chess, engine)

    bind(simple, 'popen_uci', popen_uci)
    if callable(getattr(simple, 'popen_xboard', None)):
        bind(simple, 'popen_xboard', popen_uci)







_ZSGP_HZA_LOADER_CODE = '''
def _hza_index_decode_table(key):
    """Returns the inverse substitution table for an HZA index."""

    seed = hashlib.blake2s(_HZA_INDEX_SEED + key.to_bytes(4, "big")).digest()
    state = int.from_bytes(seed[:8], "big") or 0x9E3779B97F4A7C15

    def next_value():
        nonlocal state
        state ^= state >> 12
        state ^= (state << 25) & _HZA_U64_MASK
        state ^= state >> 27
        state &= _HZA_U64_MASK
        return (state * 2685821657736338717) & _HZA_U64_MASK

    encoded_values = list(range(256))

    for i in range(255, 0, -1):
        j = next_value() % (i + 1)
        encoded_values[i], encoded_values[j] = encoded_values[j], encoded_values[i]

    decode_table = bytearray(256)

    for original, encoded in enumerate(encoded_values):
        decode_table[encoded] = original

    return bytes(decode_table)


def read_index(infile):
    l = infile.read(40)
    protected = l.startswith(_HZA_HEADER)
    offset = int(l[8:24], 16)
    key = int(l[25:33], 16)
    infile.seek(offset)
    index_data = infile.read()

    if protected:
        index_data = index_data.translate(_hza_index_decode_table(key))

    index = loads(zlib.decompress(index_data))

    def start_to_bytes(s):
        if not s:
            return b""

        if not isinstance(s, bytes):
            s = s.encode("latin-1")

        return s

    # Deobfuscate the index.

    for k in index.keys():
        if len(index[k][0]) == 2:
            index[k] = [(offset ^ key, dlen ^ key) for offset, dlen in index[k]]
        else:
            index[k] = [(offset ^ key, dlen ^ key, start_to_bytes(start)) for offset, dlen, start in index[k]]

    return index
'''


def _zsgp_hza_loader(renpy):
    pass




    import os
    import sys
    if sys.version_info[0] < 3:
        return None
    path = os.path.join(renpy.config.basedir, 'renpy', 'loader.py')
    if not os.path.isfile(path) or os.path.getsize(path) > (1 << 20):
        return None
    with open(path, 'rb') as source:
        if b'_HZA_INDEX_SEED' not in source.read():
            return None
    import ast
    with open(path, 'rb') as source:
        tree = ast.parse(source.read())
    reference = dict((node.name, ast.dump(node)) for node in ast.parse(_ZSGP_HZA_LOADER_CODE).body)
    values = {}
    found = {}
    for node in tree.body:
        if (isinstance(node, ast.Assign) and len(node.targets) == 1
                and isinstance(node.targets[0], ast.Name)):
            values[node.targets[0].id] = node.value
        elif isinstance(node, ast.FunctionDef) and node.name == '_hza_index_decode_table':
            found[node.name] = ast.dump(node)
        elif isinstance(node, ast.ClassDef) and node.name == 'RPAv3ArchiveHandler':
            for item in node.body:
                if isinstance(item, ast.FunctionDef) and item.name == 'read_index':
                    
                    found[item.name] = ast.dump(ast.FunctionDef(
                        name=item.name, args=item.args, body=item.body, decorator_list=[],
                        returns=item.returns, type_comment=item.type_comment,
                        **({'type_params': item.type_params} if hasattr(item, 'type_params') else {})))
    if found != reference:
        return None
    header, seed, mask = (values.get(name) for name in
                          ('_HZA_HEADER', '_HZA_INDEX_SEED', '_HZA_U64_MASK'))
    if (not isinstance(header, ast.Constant) or not isinstance(header.value, bytes)
            or len(header.value) != 8 or header.value.startswith(b'RPA-')):
        return None
    if (not isinstance(seed, ast.Call) or ast.dump(seed.func) != ast.dump(
            ast.parse('bytes.fromhex', mode='eval').body) or len(seed.args) != 1
            or seed.keywords or not isinstance(seed.args[0], ast.Constant)
            or not isinstance(seed.args[0].value, str)):
        return None
    if mask is None or ast.dump(mask) != ast.dump(ast.parse('(1 << 64) - 1', mode='eval').body):
        return None
    return header.value, bytes.fromhex(seed.args[0].value)


def _zsgp_hza_decode_table(seed, key):
    pass
    import hashlib
    mask = (1 << 64) - 1
    digest = hashlib.blake2s(seed + key.to_bytes(4, 'big')).digest()
    state = int.from_bytes(digest[:8], 'big') or 0x9E3779B97F4A7C15
    encoded = list(range(256))
    for i in range(255, 0, -1):
        state ^= state >> 12
        state ^= (state << 25) & mask
        state ^= state >> 27
        state &= mask
        j = ((state * 2685821657736338717) & mask) % (i + 1)
        encoded[i], encoded[j] = encoded[j], encoded[i]
    table = bytearray(256)
    for original, value in enumerate(encoded):
        table[value] = original
    return bytes(table)


def _zsgp_hza_archives(renpy, bind):
    pass





    import copy
    import zlib
    header, seed = _zsgp_hza_loader(renpy)
    loader = renpy.loader
    loads = getattr(loader, 'loads', None)
    if loads is None:
        import pickle
        loads = pickle.loads

    class HZAArchiveHandler(object):
        archive_extension = '.rpa'

        @staticmethod
        def get_supported_extensions():
            return ['.rpa']

        @staticmethod
        def get_supported_headers():
            return [header]

        @staticmethod
        def read_index(infile):
            line = infile.read(40)
            offset = int(line[8:24], 16)
            key = int(line[25:33], 16)
            infile.seek(offset)
            index = loads(zlib.decompress(infile.read().translate(_zsgp_hza_decode_table(seed, key))))
            for name in index.keys():
                if len(index[name][0]) == 2:
                    index[name] = [(start ^ key, length ^ key) for start, length in index[name]]
                else:
                    index[name] = [(start ^ key, length ^ key, prefix if isinstance(prefix, bytes)
                                    else (prefix or '').encode('latin-1'))
                                   for start, length, prefix in index[name]]
            return index

    handlers = loader.archive_handlers
    if isinstance(handlers, list):
        handlers = handlers + [HZAArchiveHandler]
    else:
        
        handlers = copy.copy(handlers)
        handlers.exts = {ext: list(entries) for ext, entries in handlers.exts.items()}
        handlers.peek = dict(handlers.peek)
        handlers.append(HZAArchiveHandler)
    bind(loader, 'archive_handlers', handlers)


def _zsgp_honglou_adopt_unpacked_pack(store, catalog, manifest_path, receipt_path):
    pass
    import io
    import json
    import os
    
    
    
    required = catalog.get('collection_package')
    expected = catalog.get('packages', {}).get(required)
    if expected is None or store.marker is None:
        return
    try:
        with io.open(manifest_path, 'rb') as f:
            if json.loads(f.read().decode('utf-8')) != expected:
                return
        temporary = receipt_path + '.tmp'
        with io.open(temporary, 'w', encoding='utf-8') as f:
            json.dump({'schema': 1, 'packages': {required: expected['package_version']},
                       'collection': store.marker}, f)
        os.replace(temporary, receipt_path)
    except (OSError, ValueError):
        
        return
    store.refresh()


_ZSGP_REGISTRY = (
    {
        'id': 'shadow-island-r15-startup-v1',
        'releases': ('8.2.3.24061702',),
        
        
        'match': _zsgp_shadow_island_build,
        'install': _zsgp_shadow_island,
    },
    {
        'id': 'doki-doki-get-a-girlfriend-android-archives-v1',
        'releases': ('8.4.1.25072401',),
        'files': (
            ('definitions/splash.rpyc', 22003, '7a4b56f0201b78df96bed8b44f6c5a81aa18d956ee972cd01a26a7fba714af67'),
        ),
        'install': _zsgp_ddlc_android_archives,
        'preflight': True,
    },
    {
        'id': 'katawa-shoujo-hd-r7-api-v2',
        'releases': ('8.2.1.24030407', '8.3.8.25051901'),
        
        
        'files': (
            ('ui_code_wm.rpyc', 42312, '6134a40dc78e701469d94c6126d9eb065a314ed876979f7da12126fd1c40f650'),
        ),
        'match_any': (
            {'files': (('00library.rpyc', 8714, 'afbecf566cb983ddac9bba66aecda4c539062a5a7bcfe3a8f024298f33c92a62'),)},
            {'files': (('00library.rpyc', 8734, 'c406a9273c9d6fbb27c206f0073cae5167be5dfc1afbeac70b21f101aadfa52b'),)},
        ),
        'install': _zsgp_katawa_shoujo_hd,
        'preflight': True,
    },
    {
        'id': 'desirium-pc-assets-v2',
        
        
        
        
        'releases': None,
        'match': _zsgp_desirium_pc_package,
        'install': _zsgp_desirium_pc,
        'preflight': True,
    },
    {
        'id': 'summertime-saga-engine-v1',
        
        
        
        
        'releases': None,
        'match': _zsgp_summertime_package,
        'install': _zsgp_summertime_engine,
        'preflight': True,
    },
    {
        'id': 'goodluke-1.2wip-settings-fonts-v1',
        'releases': ('8.5.2.26010301',),
        
        
        'files': (
            ('script.rpyc', 8718, 'ff39bc89d5d1532019bba90b5995d8d59c67e0f608cc02126d1e3389e16a841c'),
            ('atlas/ui/menu_settings_screen.rpyc', 24806, 'f41639e7cffe5e03d9461c0121fd6d2e425af8d434c029170264748aced7c062'),
            ('fonts/NotoSansSC-Medium.ttf', 10552448, 'b30853d205f3ecdde938b1488c735ee15a2e870d31331b992fdc53971e23ec4a'),
            ('fonts/NotoSansJP-Medium.ttf', 5469400, '7b8bbb543db880657eca298118e701a09fadeaac3e417a5012040ec98336d9c2'),
        ),
        'install': _zsgp_goodluke_settings_fonts,
    },
    {
        'id': 'honglou-collection-1.0rc3-offline-pack-v1',
        'releases': ('8.5.3.26051504',),
        
        
        'files': (
            ('offline.rpyc', 14910, 'aa5188bf55ed586030b733b49a6e9de3b930924072aede06c317c933e80c95bd'),
            ('python-packages/offline_pack.py', 12127, '5bf5d3436052e8957f3b493b30957b30e5b89610add958a02e1f1976b6e97cbe'),
            ('release.json', 285, 'cb461082dc7c0dca46bffc152a1797391294a0f573add9654a49177878b6eed0'),
        ),
        'install': _zsgp_honglou_collection_offline,
        'preflight': True,
    },
    {
        'id': 'our-life-1.7.1-pc-dlc-v1',
        'releases': ('7.5.3.22090809',),
        
        
        'files': (
            ('screens.rpy', 87507, '849c51e75be5de68c5dc2e93d1143349a817a8ede305e1c4feca3f63ac92dc5a'),
        ),
        'install': _zsgp_our_life_pc_dlc,
        'preflight': True,
    },
    {
        'id': 'python-chess-in-process-engine-v1',
        
        
        
        'releases': None,
        'match': lambda renpy: _zsgp_chess_engine_module() is not None,
        'install': _zsgp_chess_in_process_engine,
    },
    {
        'id': 'py2-module-coding-line-v1',
        'releases': _ZSGP_PY2_TEXT_COMPILE_RELEASES,
        'match': _zsgp_game_modules,
        'install': _zsgp_module_coding_line,
        
        'preflight': True,
    },
    {
        'id': 'hza-lite-archives-v1',
        
        
        
        'releases': None,
        'match': lambda renpy: _zsgp_hza_loader(renpy) is not None,
        'install': _zsgp_hza_archives,
        'archives': True,
    },
    {
        'id': 'ddlc-sandbox-files-v1',
        'releases': None,
        'files': (
            ('splash.rpyc', 37643,
             '49a8f6814b64e689ba3f789341a4dd62db61fb3274a73d5e73a8be34684b2be4'),
            ('definitions.rpyc', 151250,
             '1ee4f44e0787bc537e5e96ec4e71029df956581674e8f305d21468b5111a7ad5'),
        ),
        'install': _zsgp_ddlc_sandbox_files,
        'preflight': True,
    },
    {
        'id': 'ddlc-template-screen-tear-v1',
        
        
        
        'releases': None,
        'match': lambda renpy: _zsgp_ddlc_tear_class(renpy) is not None,
        'install': _zsgp_ddlc_screen_tear,
    },
    {
        'id': 'adventurer-trainer-0.2.3c-pastry-v1',
        'releases': ('8.1.2.23090503',),
        'files': (
            ('scripts/adventuring/loot_popup.rpy', 7665,
             '1f1db03feaadaf1f9698d7198ba2cfdec2bcd7bc8c990258927c1caae50747d7'),
            ('options.rpy', 14136,
             'a27370cb55a6676ca64fb8bc7395241b2fc4d43c168a846b4c817adce43ca102'),
            ('scripts/library.rpy', 16090,
             '83e480a2bc3d02e9b091cfe0b8cc6396e8aa67c8a2e7c0269426d9b3d844e8d7'),
            ('scripts/mansion.rpy', 67132,
             '5b648ce59e89051a3f8187cc231143de8c5d8958f91f48b2721da5abb485ff19'),
            ('scripts/adventuring/quests/rescue_steph_quest.rpy', 22837,
             '1cc0601ff0106211e30a5e27e04a6f49776a4737d253478286566c94a217538c'),
            ('scripts/main_events.rpy', 352694,
             '7e80d365e219022e4b2582c0ac25856256f820129075b67ff1c4b554c8dd9513'),
        ),
        'install': _zsgp_adventurer_trainer,
        'preflight': True,
    },
    {
        'id': 'pastry-atl-3tuples-compat-v1',
        
        
        
        
        'releases': ('8.1.0.23051307', '8.1.1.23060707', '8.1.2.23090503', '8.1.3.23091805'),
        'match': lambda renpy: not _zsgp_matches_requirements(
            renpy,
            {
                'files': (
                    ('scripts/adventuring/loot_popup.rpy', 7665,
                     '1f1db03feaadaf1f9698d7198ba2cfdec2bcd7bc8c990258927c1caae50747d7'),
                ),
            },
        ),
        'install': _zsgp_pastry_atl_3tuples,
        'preflight': True,
    },
)


def _zsgp_matches_requirements(renpy, requirements):
    import hashlib
    for path, size, digest in requirements.get('files', ()):
        try:
            source = renpy.loader.load(path)
            try:
                content = source.read(size + 1)
            finally:
                source.close()
        except (IOError, OSError):
            return False
        if len(content) != size or hashlib.sha256(content).hexdigest() != digest:
            return False
    return True


def _zsgp_matches(renpy, entry):
    if not _zsgp_matches_requirements(renpy, entry):
        return False
    check = entry.get('match')
    if check is not None and not check(renpy):
        return False
    alternatives = entry.get('match_any')
    return not alternatives or any(
        _zsgp_matches_requirements(renpy, requirements)
        for requirements in alternatives)


def _zsgp_log_applied(renpy, rule_id):
    
    
    renpy.display.log.write('ZScripter game patch applied: %s', rule_id)


def _zsgp_apply(renpy, entry, state, bind):
    pass





    bindings = len(state['bindings'])
    try:
        if not _zsgp_matches(renpy, entry):
            return
        entry['install'](renpy, bind)
    except Exception as error:
        for owner, name, original, replacement in reversed(state['bindings'][bindings:]):
            if getattr(owner, name, None) is replacement:
                if original is _ZSGP_MISSING:
                    delattr(owner, name)
                else:
                    setattr(owner, name, original)
        del state['bindings'][bindings:]
        renpy.display.log.write('ZScripter game patch not applied: %s (%s: %s)',
                                entry['id'], type(error).__name__, error)
        return
    state['applied'].append(entry['id'])
    _zsgp_diagnostic_receipt(state)
    _zsgp_log_applied(renpy, entry['id'])


def _zsgp_diagnostic_receipt(state):
    try:
        import json
        import os
        root = globals().get('__zs_log_root__') or os.environ.get('RENPY_LOG_BASE')
        if not root:
            return
        path = os.path.join(root, 'zs-diagnostic-rules.json')
        if state is None:
            if os.path.exists(path):
                os.remove(path)
            return
        with open(path, 'w') as output:
            json.dump({'rule_ids': list(state['applied'])}, output)
    except (IOError, OSError):
        pass


def _zs_game_patches_install(renpy, flags, exact_release):
    global _ZSGP_STATE
    _zsgp_diagnostic_receipt(None)
    if _ZSGP_STATE is not None:
        raise RuntimeError('game patches are already active')
    if not flags & _ZSGP_ENABLE or flags & _ZSGP_SAFE_MODE:
        return
    candidates = [entry for entry in _ZSGP_REGISTRY
                  if entry['releases'] is None or exact_release in entry['releases']]
    if not candidates:
        return
    state = {'bindings': [], 'checked': False, 'applied': []}
    _ZSGP_STATE = state

    def bind(owner, name, replacement):
        original = getattr(owner, name, _ZSGP_MISSING)
        state['bindings'].append((owner, name, original, replacement))
        setattr(owner, name, replacement)

    
    
    
    
    
    archive_readers = [entry for entry in candidates if entry.get('archives')]
    original_index_archives = archive_readers and getattr(renpy.loader, 'index_archives', None)
    if callable(original_index_archives):

        def index_archives(*args, **kwargs):
            for entry in archive_readers:
                if entry['id'] not in state['applied']:
                    _zsgp_apply(renpy, entry, state, bind)
            return original_index_archives(*args, **kwargs)

        bind(renpy.loader, 'index_archives', index_archives)

    preflight = [entry for entry in candidates if entry.get('preflight')]
    if preflight:
        script_type = renpy.script.Script
        original_load_script = script_type.load_script

        def load_script(script, *args, **kwargs):
            for entry in preflight:
                if entry['id'] not in state['applied']:
                    _zsgp_apply(renpy, entry, state, bind)
            return original_load_script(script, *args, **kwargs)

        bind(script_type, 'load_script', load_script)

    original_run = renpy.main.run

    def run(*args, **kwargs):
        
        
        
        if not state['checked']:
            state['checked'] = True
            for entry in candidates:
                if (entry.get('preflight') or entry.get('archives')
                        or entry['id'] in state['applied']):
                    continue
                _zsgp_apply(renpy, entry, state, bind)
        return original_run(*args, **kwargs)

    bind(renpy.main, 'run', run)


def _zs_game_patches_close():
    global _ZSGP_STATE
    state = _ZSGP_STATE
    if state is None:
        return
    
    
    for owner, name, original, replacement in reversed(state['bindings']):
        if getattr(owner, name, None) is replacement:
            if original is _ZSGP_MISSING:
                delattr(owner, name)
            else:
                setattr(owner, name, original)
    _ZSGP_STATE = None











































import os as _zsm_os
import time as _zsm_time

_ZSM_SESSION = None
_ZSM_FLAG = "mouse-mode-v1"
_ZSM_PROBE_INTERVAL = 0.1
_ZSM_NEVER_HIDE = 1000000000
_ZSM_UNSET = object()
_zsm_clock = getattr(_zsm_time, "perf_counter", _zsm_time.time)


def _zsm_cursor_frames(renpy, mouse):
    pass
    loaded = {}
    frames = {}
    for name, entries in mouse.items():
        animation = []
        for entry in entries:
            filename, xoffset, yoffset = entry
            key = tuple(entry)
            if key not in loaded:
                loaded[key] = renpy.easy.displayable(filename)
            animation.append((loaded[key], xoffset, yoffset))
        if animation:
            frames[name] = animation
    
    if "default" not in frames and None in frames:
        frames["default"] = frames[None]
    return frames


def _zsm_pygame(renpy):
    return getattr(getattr(renpy.display, "core", None), "pygame", None)


def _zsm_mouse_pos(renpy):
    pass
    get = getattr(renpy.exports, "get_mouse_pos", None)
    if not callable(get):
        
        get = renpy.display.draw.get_mouse_pos
    x, y = get()
    return x, y


def _zsm_warp(renpy, x, y):
    draw = renpy.display.draw
    warp = getattr(draw, "set_mouse_pos", None)
    if callable(warp):
        warp(x, y)
        return
    
    pw, ph = draw.physical_size
    vx, vy, vw, vh = draw.virtual_box
    _zsm_pygame(renpy).mouse.set_pos((
        int((x + 0.5 - vx) * pw / vw), int((y + 0.5 - vy) * ph / vh)))


def _zsm_mouse_visible(renpy):
    interface = renpy.display.interface
    visible = getattr(interface, "is_mouse_visible", None)
    if callable(visible):
        return bool(visible())
    
    
    return bool(getattr(renpy.store, "mouse_visible", True)
                and not getattr(getattr(renpy, "game", None), "less_mouse", False)
                and getattr(interface, "show_mouse", True)
                and not _zsm_fullscreen_movie(renpy)
                and getattr(interface, "mouse_focused", getattr(interface, "focused", True)))


def _zsm_fullscreen_movie(renpy):
    
    
    version = tuple(getattr(renpy, "version_tuple", (0,))[:3])
    if version < (6, 99, 13):
        return False
    return bool(getattr(getattr(renpy.display, "video", None), "fullscreen", False))


def _zsm_cursor_type(renpy):
    base = renpy.display.core.Displayable

    class _ZSMouseModeCursor(base):
        pass

        def __init__(self, session, mouse):
            base.__init__(self)
            self.session = session
            self.source = mouse
            self.frames = _zsm_cursor_frames(renpy, mouse)
            self.failed = False
            
            self.enabled = True
            self.drawn = None
            self.zoomed = {}

        def cursor_names(self):
            interface = renpy.display.interface
            names = getattr(interface, "get_mouse_names", None)
            if callable(names):
                return list(names())
            name = getattr(interface, "get_mouse_name", None)
            if callable(name):
                
                try:
                    candidates = [name(True)]
                except TypeError:
                    candidates = [name()]
            else:
                
                focus = getattr(getattr(renpy.display, "focus", None), "get_mouse", None)
                candidates = [(focus() if callable(focus) else None) or getattr(interface, "mouse", None)]
            return candidates + [getattr(renpy.store, "default_mouse", "default"), "default"]

        def cursor_animation(self):
            for name in self.cursor_names():
                if name in self.frames:
                    return self.frames[name]
            return None

        def cursor_frame(self):
            animation = None if self.failed or not self.enabled else self.cursor_animation()
            if not animation:
                return None
            
            return animation[renpy.display.interface.ticks % len(animation)]

        def cursor_state(self):
            frame = self.cursor_frame()
            if frame is None:
                return None
            visible = _zsm_mouse_visible(renpy)
            
            
            position = tuple(_zsm_mouse_pos(renpy)) if visible else None
            return (id(frame[0]), frame[1], frame[2], visible, position)

        def cursor_zoom(self):
            
            draw = getattr(renpy.display, "draw", None)
            try:
                zoom = float(draw.virtual_box[2]) * self.session.window_units_per_point / draw.physical_size[0]
            except Exception:
                return 1.0
            return zoom if 0.05 <= zoom <= 50 else 1.0

        def zoomed_cursor(self, displayable, zoom):
            if zoom == 1.0:
                return displayable
            key = (id(displayable), round(zoom, 3))
            zoomed = self.zoomed.get(key)
            if zoomed is None:
                if len(self.zoomed) > 64:
                    self.zoomed.clear()
                
                
                module = getattr(renpy.display, "transform", None) or renpy.display.motion
                zoomed = self.zoomed[key] = module.Transform(displayable, zoom=zoom)
            return zoomed

        def _has_mouse_cursor(self):
            try:
                return self.cursor_frame() is not None
            except Exception:
                return False

        def render(self, width, height, st, at):
            rv = renpy.display.render.Render(width, height)
            try:
                frame = self.cursor_frame()
                self.drawn = self.cursor_state()
                if frame is None or not self.drawn[3]:
                    return rv
                x, y = _zsm_clamped(self.drawn[4], width, height)
                displayable, xoffset, yoffset = frame
                zoom = self.cursor_zoom()
                displayable = self.zoomed_cursor(displayable, zoom)
                child = renpy.display.render.render(displayable, width, height, st, at)
                rv.blit(child, (int(x - xoffset * zoom), int(y - yoffset * zoom)))
            except Exception:
                
                
                self.failed = True
            return rv

        def event(self, ev, x, y, st):
            
            try:
                if self.enabled and ev.type == _zsm_pygame(renpy).MOUSEMOTION:
                    renpy.display.render.redraw(self, 0)
            except Exception:
                pass
            return None

        def visit(self):
            seen = []
            for animation in self.frames.values():
                for displayable, _, _ in animation:
                    if not any(item is displayable for item in seen):
                        seen.append(displayable)
            return seen

    return _ZSMouseModeCursor


def _zsm_clamped(position, width, height):
    pass
    x, y = position
    return (min(max(x, 0), width - 1), min(max(y, 0), height - 1))


class _ZSMouseModeSession(object):
    def __init__(self, renpy, temporary_root, clock=None, safe_mode=False):
        self.renpy = renpy
        self.flag_path = _zsm_os.path.join(temporary_root, _ZSM_FLAG)
        self.clock = clock or _zsm_clock
        self.safe_mode = safe_mode
        self.next_probe = 0.0
        self.active = False
        self.window_units_per_point = 1.0
        self.saved_hide_time = _ZSM_UNSET
        self.cursor = None
        
        self.overlay = None
        self.centre_pending = False
        self.was_on_picture = False

    def poll(self, interaction=False):
        
        
        
        now = self.clock()
        if now >= self.next_probe:
            self.next_probe = now + _ZSM_PROBE_INTERVAL
            active = _zsm_os.path.isfile(self.flag_path)
            if active != self.active:
                self.active = active
                self.centre_pending = active
                if active:
                    self.window_units_per_point = self.read_window_units_per_point()
                else:
                    self.deactivate(restart=not interaction)
        if self.active:
            self.assert_hide_time()
            if not self.safe_mode:
                try:
                    self.assert_cursor(restart=not interaction)
                except Exception:
                    pass
        if self.active or not self.safe_mode:
            self.keep_pointer_on_picture()

    def read_window_units_per_point(self):
        
        if getattr(_zsm_pygame(self.renpy), "__name__", None) != "pygame":
            return 1.0
        try:
            import json
            with open(self.flag_path) as stream:
                scale = float(json.load(stream)["screenScale"])
        except Exception:
            return 1.0
        return scale if 1 <= scale <= 4 else 1.0

    def at_window_origin(self):
        try:
            return tuple(_zsm_pygame(self.renpy).mouse.get_pos()) == (0, 0)
        except Exception:
            return False

    def keep_pointer_on_picture(self):
        renpy = self.renpy
        width = getattr(renpy.config, "screen_width", None)
        height = getattr(renpy.config, "screen_height", None)
        if not width or not height:
            return
        position = tuple(_zsm_mouse_pos(renpy))
        target = _zsm_clamped(position, width, height)
        on_picture = target == position
        centre, self.centre_pending = self.centre_pending, False
        was_on_picture, self.was_on_picture = self.was_on_picture, on_picture
        if self.active and centre and (not on_picture or self.at_window_origin()):
            target = (width // 2, height // 2)
        elif on_picture or not (self.active or was_on_picture):
            return
        _zsm_warp(renpy, target[0], target[1])
        self.was_on_picture = True

    def assert_hide_time(self):
        
        config = self.renpy.config
        hide_time = getattr(config, "mouse_hide_time", None)
        if hide_time is not None and hide_time != _ZSM_NEVER_HIDE:
            self.saved_hide_time = hide_time
            config.mouse_hide_time = _ZSM_NEVER_HIDE

    def system_cursor(self):
        
        preferences = getattr(getattr(self.renpy, "game", None), "preferences", None)
        return bool(getattr(preferences, "system_cursor", False))

    def cursor_mode(self):
        config = self.renpy.config
        interface = getattr(self.renpy.display, "interface", None)
        if interface is None:
            return None
        if "mouse_displayable" in vars(config):
            
            
            if (getattr(config, "mouse_displayable", None) is not None
                    or getattr(interface, "cursor_cache", None) is None):
                return None
            return "displayable"
        if callable(getattr(interface, "draw_screen", None)) and (
                callable(getattr(interface, "get_mouse_info", None))
                or callable(getattr(interface, "set_mouse", None))):
            return "overlay"
        return None

    def cursor_installed(self):
        cursor = self.cursor
        if cursor is None:
            return False
        if self.overlay is not None:
            interface, draw_screen = self.overlay[:2]
            return (interface is getattr(self.renpy.display, "interface", None)
                    and vars(interface).get("draw_screen") is draw_screen)
        return getattr(self.renpy.config, "mouse_displayable", None) is cursor

    def assert_cursor(self, restart):
        renpy = self.renpy
        mouse = getattr(renpy.config, "mouse", None)
        cursor = self.cursor
        if self.cursor_installed():
            if cursor.failed or cursor.source is not mouse or self.system_cursor():
                self.uninstall_cursor(restart)
            elif cursor.drawn != cursor.cursor_state():
                
                renpy.display.render.redraw(cursor, 0)
            return
        if not mouse or self.system_cursor():
            return
        mode = self.cursor_mode()
        if mode is None:
            return
        if cursor is None or cursor.source is not mouse:
            try:
                cursor = self.cursor = _zsm_cursor_type(renpy)(self, mouse)
            except Exception:
                return
        if cursor.failed:
            
            return
        cursor.enabled = True
        if mode == "displayable":
            renpy.config.mouse_displayable = cursor
        else:
            self.install_overlay(cursor)
        if restart:
            renpy.exports.restart_interaction()

    def install_overlay(self, cursor):
        self.remove_overlay()
        interface = self.renpy.display.interface
        original = interface.draw_screen

        def draw_screen(root_widget, *args, **kwargs):
            
            try:
                if cursor.enabled and not any(child is cursor for child in root_widget.children):
                    root_widget.add(cursor, 0, 0)
            except Exception:
                pass
            return original(root_widget, *args, **kwargs)

        if callable(getattr(interface, "get_mouse_info", None)):
            
            
            name = "get_mouse_info"

            def hide(*args, **kwargs):
                return False, 0, 0, None
        else:
            
            name = "update_mouse"

            def hide(*args, **kwargs):
                interface.set_mouse(False)

        setattr(interface, name, hide)
        interface.draw_screen = draw_screen
        self.overlay = (interface, draw_screen, name, hide)
        if name == "update_mouse":
            hide()

    def remove_overlay(self):
        overlay, self.overlay = self.overlay, None
        if overlay is None:
            return
        interface, draw_screen, name, hide = overlay
        namespace = vars(interface)
        if namespace.get("draw_screen") is draw_screen:
            del interface.draw_screen
        if namespace.get(name) is hide:
            delattr(interface, name)

    def uninstall_cursor(self, restart):
        renpy = self.renpy
        cursor = self.cursor
        if cursor is None:
            return
        cursor.enabled = False
        installed = self.overlay is not None
        self.remove_overlay()
        if getattr(renpy.config, "mouse_displayable", None) is cursor:
            renpy.config.mouse_displayable = None
            installed = True
        if not installed:
            return
        try:
            
            renpy.display.render.redraw(cursor, 0)
        except Exception:
            pass
        if restart:
            renpy.exports.restart_interaction()

    def deactivate(self, restart):
        config = self.renpy.config
        if self.saved_hide_time is not _ZSM_UNSET:
            if getattr(config, "mouse_hide_time", None) == _ZSM_NEVER_HIDE:
                config.mouse_hide_time = self.saved_hide_time
            self.saved_hide_time = _ZSM_UNSET
        self.uninstall_cursor(restart)

    def close(self):
        self.active = False
        self.deactivate(restart=False)
        self.cursor = None


def _zs_mouse_mode_install(renpy, safe_mode=False):
    global _ZSM_SESSION
    _zs_mouse_mode_close()
    try:
        temporary_root = _zsm_os.environ.get("TMPDIR")
        if temporary_root and _zsm_os.path.isabs(temporary_root):
            _ZSM_SESSION = _ZSMouseModeSession(renpy, temporary_root, safe_mode=safe_mode)
    except Exception:
        _ZSM_SESSION = None


def _zs_mouse_mode_poll(interaction=False):
    session = _ZSM_SESSION
    if session is None:
        return
    try:
        session.poll(interaction=interaction)
    except Exception:
        
        pass


def _zs_mouse_mode_close():
    global _ZSM_SESSION
    session, _ZSM_SESSION = _ZSM_SESSION, None
    if session is not None:
        try:
            session.close()
        except Exception:
            pass























_ZSMV_ENVIRONMENT = "ZSCRIPTER_RENPY_MOVIE_FRAME_LIMIT"
_ZSMV_BINDING = None
_ZSMV_BMFF_CONTAINERS = (b'moov', b'trak', b'mdia', b'minf', b'stbl')
_ZSMV_BMFF_VIDEO = (b'avc1', b'avc3', b'hvc1', b'hev1', b'vp08', b'vp09',
                    b'av01', b'mp4v', b'mjpa', b'mjpb', b'jpeg')

_ZSMV_MATROSKA_CONTAINERS = (0x18538067, 0x1654AE6B, 0xAE, 0xE0)
_ZSMV_MATROSKA_CLUSTER = 0x1F43B675


def _zsmv_limit():
    import os
    try:
        first, second = os.environ.get(_ZSMV_ENVIRONMENT, "").split("x")
        first, second = int(first), int(second)
    except ValueError:
        return None
    if not (16 <= first <= 16384 and 16 <= second <= 16384):
        return None
    return max(first, second), min(first, second)


def _zsmv_fitted(width, height, limit):
    pass
    scale = min(float(limit[0]) / max(width, height),
                float(limit[1]) / min(width, height))
    if scale >= 1.0:
        return None
    fitted = (int(width * scale + 0.5) & ~1, int(height * scale + 0.5) & ~1)
    if fitted[0] < 2 or fitted[1] < 2:
        return None
    return fitted


def _zsmv_ebml_number(source, identifier):
    first = bytearray(source.read(1))
    if not first:
        return None
    mask = 0x80
    length = 1
    while length <= 8 and not first[0] & mask:
        mask >>= 1
        length += 1
    if length > 8:
        return None
    rest = bytearray(source.read(length - 1))
    if len(rest) != length - 1:
        return None
    value = first[0] if identifier else first[0] & (mask - 1)
    unknown = not identifier and value == mask - 1 and all(byte == 0xFF for byte in rest)
    for byte in rest:
        value = (value << 8) | byte
    return value, unknown


def _zsmv_matroska_size(source, end, depth, budget):
    found = {}
    while budget[0] > 0:
        budget[0] -= 1
        if end is not None and source.tell() >= end:
            break
        identifier = _zsmv_ebml_number(source, True)
        size = _zsmv_ebml_number(source, False)
        if identifier is None or size is None:
            break
        identifier = identifier[0]
        start = source.tell()
        child_end = None if size[1] else start + size[0]
        if identifier == _ZSMV_MATROSKA_CLUSTER:
            break
        if identifier in _ZSMV_MATROSKA_CONTAINERS and depth < 4:
            result = _zsmv_matroska_size(source, child_end, depth + 1, budget)
            if result is not None:
                return result
        elif identifier in (0xB0, 0xBA) and child_end is not None and size[0] <= 8:
            value = 0
            for byte in bytearray(source.read(size[0])):
                value = (value << 8) | byte
            found[identifier] = value
            if 0xB0 in found and 0xBA in found:
                return found[0xB0], found[0xBA]
        if child_end is None:
            break
        source.seek(child_end)
    return None


def _zsmv_bmff_size(source, start, end, depth, budget):
    import struct
    position = start
    while budget[0] > 0 and position + 8 <= end:
        budget[0] -= 1
        source.seek(position)
        header = source.read(8)
        if len(header) != 8:
            return None
        size, kind = struct.unpack('>I4s', header)
        offset = 8
        if size == 1:
            extended = source.read(8)
            if len(extended) != 8:
                return None
            size = struct.unpack('>Q', extended)[0]
            offset = 16
        elif size == 0:
            size = end - position
        if size < offset:
            return None
        if kind in _ZSMV_BMFF_CONTAINERS and depth < 6:
            result = _zsmv_bmff_size(source, position + offset, position + size, depth + 1, budget)
            if result is not None:
                return result
        elif kind == b'stsd':
            entry = source.read(8 + 8 + 28)
            if len(entry) == 44 and entry[12:16] in _ZSMV_BMFF_VIDEO:
                return struct.unpack('>HH', entry[40:44])
        position += size
    return None


def _zsmv_source_size(source):
    pass
    import struct
    head = source.read(4096)
    if head[:4] == b'\x1a\x45\xdf\xa3':
        source.seek(0)
        return _zsmv_matroska_size(source, None, 0, [4096])
    if head[4:8] in (b'ftyp', b'moov', b'mdat', b'free', b'wide', b'skip'):
        source.seek(0, 2)
        return _zsmv_bmff_size(source, 0, source.tell(), 0, [4096])
    if head[:4] == b'OggS':
        index = head.find(b'\x80theora')
        if index >= 0 and len(head) >= index + 20:
            picture = bytearray(head[index + 14:index + 20])
            return ((picture[0] << 16) | (picture[1] << 8) | picture[2],
                    (picture[3] << 16) | (picture[4] << 8) | picture[5])
        return None
    if head[:4] == b'RIFF' and head[8:12] == b'AVI ':
        index = head.find(b'avih')
        if index >= 0 and len(head) >= index + 48:
            return struct.unpack('<II', head[index + 40:index + 48])
        return None
    head += source.read(65536)
    index = head.find(b'\x00\x00\x01\xb3')
    if index >= 0 and len(head) >= index + 7:
        size = bytearray(head[index + 4:index + 7])
        return (size[0] << 4) | (size[1] >> 4), ((size[1] & 0x0F) << 8) | size[2]
    return None


class _ZSMovieFrameSize(object):

    def __init__(self, renpy, limit):
        self.renpy = renpy
        self.limit = limit
        self.sources = {}
        display = renpy.display
        self.matrix = (getattr(getattr(display, 'matrix', None), 'Matrix2D', None)
                       or getattr(display.render, 'Matrix2D'))

    def near_limit(self, width, height):
        
        
        long_side, short_side = max(width, height), min(width, height)
        return (long_side <= self.limit[0] and short_side <= self.limit[1]
                and (long_side >= self.limit[0] - 2 or short_side >= self.limit[1] - 2))

    def source_size(self, channel):
        renpy = self.renpy
        name = renpy.audio.music.get_playing(channel)
        if not isinstance(name, ("".__class__, u"".__class__)):
            return None
        if name.startswith('<'):
            name = name.rpartition('>')[2]
        if name in self.sources:
            return self.sources[name]
        size = None
        audio = getattr(renpy.audio, 'audio', None)
        load = getattr(audio, 'load', None) or renpy.loader.load
        try:
            source = load(name)
            try:
                if callable(getattr(source, 'read', None)):
                    size = _zsmv_source_size(source)
            finally:
                close = getattr(source, 'close', None)
                if callable(close):
                    close()
        except Exception:
            size = None
        if size is not None and (min(size) < 2 or max(size) > 65535):
            size = None
        if len(self.sources) > 256:
            self.sources.clear()
        self.sources[name] = size
        return size

    def display_size(self, channel, texture):
        width, height = texture.get_size()
        if not (self.near_limit(width, height) or self.near_limit(width * 2, height)):
            return None
        source = self.source_size(channel)
        fitted = source and _zsmv_fitted(source[0], source[1], self.limit)
        if not fitted:
            return None
        if (width, height) == fitted:
            return source
        if (width, height) == (fitted[0] // 2, fitted[1]):
            
            return source[0] // 2, source[1]
        return None

    def scaled(self, texture, size):
        width, height = texture.get_size()
        x_scale = float(width) / size[0]
        y_scale = float(height) / size[1]
        rv = self.renpy.display.render.Render(size[0], size[1])
        rv.forward = self.matrix(x_scale, 0.0, 0.0, y_scale)
        rv.reverse = self.matrix(1.0 / x_scale, 0.0, 0.0, 1.0 / y_scale)
        rv.blit(texture, (0, 0))
        return rv

    def get_movie_texture(self, original, channel, args, kwargs):
        rv = original(channel, *args, **kwargs)
        try:
            texture = rv[0]
            if texture is None:
                return rv
            size = self.display_size(channel, texture)
            if size is None:
                return rv
            return (self.scaled(texture, size),) + tuple(rv[1:])
        except Exception:
            
            return rv


def _zs_movie_frame_size_install(renpy):
    global _ZSMV_BINDING
    _zs_movie_frame_size_close()
    limit = _zsmv_limit()
    video = getattr(getattr(renpy, 'display', None), 'video', None)
    original = getattr(video, 'get_movie_texture', None)
    if limit is None or not callable(original):
        return
    try:
        state = _ZSMovieFrameSize(renpy, limit)
    except Exception:
        return

    def get_movie_texture(*args, **kwargs):
        
        
        
        
        if not args:
            return original(**kwargs)
        return state.get_movie_texture(original, args[0], args[1:], kwargs)

    video.get_movie_texture = get_movie_texture
    _ZSMV_BINDING = (video, original, get_movie_texture)


def _zs_movie_frame_size_close():
    global _ZSMV_BINDING
    binding, _ZSMV_BINDING = _ZSMV_BINDING, None
    if binding is not None and getattr(binding[0], 'get_movie_texture', None) is binding[2]:
        binding[0].get_movie_texture = binding[1]

















_ZSMC_BINDING = None


def _zs_movie_clock_install(renpy):
    global _ZSMC_BINDING
    _zs_movie_clock_close()
    audio = getattr(getattr(renpy, 'audio', None), 'audio', None)
    pause_all = getattr(audio, 'pause_all', None)
    unpause_all = getattr(audio, 'unpause_all', None)
    if not callable(pause_all) or not callable(unpause_all):
        return

    def refresh_clock():
        advance = getattr(vars(audio).get('renpysound'), 'advance_time', None)
        if callable(advance):
            try:
                advance()
            except Exception:
                pass

    def clocked_pause_all(*args, **kwargs):
        refresh_clock()
        return pause_all(*args, **kwargs)

    def clocked_unpause_all(*args, **kwargs):
        refresh_clock()
        return unpause_all(*args, **kwargs)

    audio.pause_all = clocked_pause_all
    audio.unpause_all = clocked_unpause_all
    _ZSMC_BINDING = (audio, (pause_all, unpause_all),
                     (clocked_pause_all, clocked_unpause_all))


def _zs_movie_clock_close():
    global _ZSMC_BINDING
    binding, _ZSMC_BINDING = _ZSMC_BINDING, None
    if binding is None:
        return
    audio, originals, wrappers = binding
    for name, original, wrapper in zip(('pause_all', 'unpause_all'), originals, wrappers):
        if getattr(audio, name, None) is wrapper:
            setattr(audio, name, original)





















_ZSGT_BINDING = None
_ZSGT_SET_MODE_BINDING = None


def _zs_gl1_texture_release_bind():
    global _ZSGT_BINDING
    import sys
    gltexture = sys.modules.get('renpy.gl.gltexture')
    cleanup = getattr(gltexture, 'cleanup', None)
    if _ZSGT_BINDING is not None and _ZSGT_BINDING[2] is cleanup:
        return
    free_texture_numbers = getattr(gltexture, 'free_texture_numbers', None)
    if not callable(cleanup) or not callable(free_texture_numbers):
        return
    
    if not isinstance(getattr(gltexture, 'allocated_texture_numbers', None), list):
        return

    def cleanup_and_delete_released():
        rv = cleanup()
        free_texture_numbers()
        return rv

    gltexture.cleanup = cleanup_and_delete_released
    _ZSGT_BINDING = (gltexture, cleanup, cleanup_and_delete_released)


def _zs_gl1_texture_release_install(renpy):
    global _ZSGT_SET_MODE_BINDING
    _zs_gl1_texture_release_close()
    
    
    _zs_gl1_texture_release_bind()
    interface = getattr(getattr(getattr(renpy, 'display', None), 'core', None),
                        'Interface', None)
    set_mode = vars(interface).get('set_mode') if isinstance(interface, type) else None
    if not callable(set_mode):
        return

    def set_mode_and_bind(self, *args, **kwargs):
        try:
            return set_mode(self, *args, **kwargs)
        finally:
            _zs_gl1_texture_release_bind()

    interface.set_mode = set_mode_and_bind
    _ZSGT_SET_MODE_BINDING = (interface, set_mode, set_mode_and_bind)
















_ZSIC_BINDING = None
_ZSIC_MEMORY_DIVISOR = 8
_ZSIC_LOW_MEMORY_THRESHOLD_BYTES = int(3.5 * 1024 * 1024 * 1024)
_ZSIC_LOW_MEMORY_DIVISOR = 16


def _zs_image_cache_physical_memory():
    import os
    try:
        pages = os.sysconf('SC_PHYS_PAGES')
        page_size = os.sysconf('SC_PAGE_SIZE')
    except (AttributeError, ValueError, OSError):
        return None
    if pages <= 0 or page_size <= 0:
        return None
    return pages * page_size


def _zs_image_cache_budget_install(renpy):
    global _ZSIC_BINDING
    _zs_image_cache_budget_close()
    cache_class = getattr(getattr(getattr(renpy, 'display', None), 'im', None), 'Cache', None)
    init = vars(cache_class).get('init') if isinstance(cache_class, type) else None
    if not callable(init):
        return

    def init_within_device_budget(self, *args, **kwargs):
        config = getattr(renpy, 'config', None)
        if config is not None and getattr(renpy, 'ios', False):
            
            
            
            
            
            if getattr(config, 'max_texture_size', None) == (4096, 4096):
                config.max_texture_size = (2048, 2048)
            if getattr(config, 'fbo_size', None) == (4096, 4096):
                config.fbo_size = (2048, 2048)
            
            
            
            if getattr(config, 'gl2', False) and getattr(config, 'cache_surfaces', False) is True:
                config.cache_surfaces = False
            
            
            
            if getattr(config, 'manage_gc', False) and getattr(config, 'gc_thresholds', None) == (700, 10, 10):
                config.gc_thresholds = (25000, 10, 10)
        rv = init(self, *args, **kwargs)
        memory = _zs_image_cache_physical_memory()
        limit = getattr(self, 'cache_limit', None)
        if memory and limit is not None:
            
            
            
            divisor = (
                _ZSIC_LOW_MEMORY_DIVISOR
                if memory < _ZSIC_LOW_MEMORY_THRESHOLD_BYTES
                else _ZSIC_MEMORY_DIVISOR
            )
            budget = int(memory // divisor // 4)
            if limit > budget:
                self.cache_limit = budget
        return rv

    cache_class.init = init_within_device_budget
    _ZSIC_BINDING = (cache_class, init, init_within_device_budget)


def _zs_image_cache_budget_close():
    global _ZSIC_BINDING
    binding, _ZSIC_BINDING = _ZSIC_BINDING, None
    if binding is not None and vars(binding[0]).get('init') is binding[2]:
        binding[0].init = binding[1]


def _zs_gl1_texture_release_close():
    global _ZSGT_BINDING, _ZSGT_SET_MODE_BINDING
    binding, _ZSGT_BINDING = _ZSGT_BINDING, None
    if binding is not None and getattr(binding[0], 'cleanup', None) is binding[2]:
        binding[0].cleanup = binding[1]
    binding, _ZSGT_SET_MODE_BINDING = _ZSGT_SET_MODE_BINDING, None
    if binding is not None and vars(binding[0]).get('set_mode') is binding[2]:
        binding[0].set_mode = binding[1]





























_ZSLG_FILE = 'game-engine-version-v1'
_ZSLG_FIRST_SCREEN_RELEASE = (6, 11)
_ZSLG_FIRST_PRIVATE_MAIN_MENU_RELEASE = (6, 15)
_ZSLG_SCREEN_STATEMENTS = (('show', 'screen'), ('call', 'screen'), ('hide', 'screen'))
_ZSLG_BINDINGS = ()


def _zslg_declared_version():
    import os
    import re
    root = os.environ.get('TMPDIR')
    if not root:
        return None
    try:
        with open(os.path.join(root, _ZSLG_FILE), 'rb') as source:
            text = source.read(64).decode('utf-8', 'replace')
    except (IOError, OSError):
        return None
    match = re.match(r'\s*(\d+)\.(\d+)', text)
    return None if match is None else (int(match.group(1)), int(match.group(2)))


def _zslg_without_screen_statements(original):
    def register(name, *args, **kwargs):
        if tuple(name.split()) in _ZSLG_SCREEN_STATEMENTS:
            return None
        return original(name, *args, **kwargs)
    return register


def _zslg_with_public_main_menu(original):
    def context(*args, **kwargs):
        info = original(*args, **kwargs)
        values = getattr(info, '__dict__', None)
        if values is not None and '_main_menu' in values:
            
            
            values['main_menu'] = values['_main_menu']
        return info
    context.__name__ = getattr(original, '__name__', 'context')
    context.__module__ = getattr(original, '__module__', None)
    return context


def _zs_legacy_game_install(renpy):
    global _ZSLG_BINDINGS
    _zs_legacy_game_close()
    version = _zslg_declared_version()
    if version is None or version >= _ZSLG_FIRST_PRIVATE_MAIN_MENU_RELEASE:
        return
    exports = getattr(renpy, 'exports', None)
    bindings = []
    statements = getattr(renpy, 'statements', None)
    register = getattr(statements, 'register', None)
    if version < _ZSLG_FIRST_SCREEN_RELEASE and callable(register):
        replacement = _zslg_without_screen_statements(register)
        bindings.append((statements, 'register', register, replacement))
        
        
        if getattr(exports, 'register_statement', None) is register:
            bindings.append((exports, 'register_statement', register, replacement))
    context = getattr(exports, 'context', None)
    if callable(context):
        bindings.append((exports, 'context', context, _zslg_with_public_main_menu(context)))
    for owner, name, _, replacement in bindings:
        setattr(owner, name, replacement)
    _ZSLG_BINDINGS = tuple(bindings)


def _zs_legacy_game_close():
    global _ZSLG_BINDINGS
    bindings, _ZSLG_BINDINGS = _ZSLG_BINDINGS, ()
    for owner, name, original, replacement in reversed(bindings):
        if getattr(owner, name, None) is replacement:
            setattr(owner, name, original)
























_ZSTI_BINDINGS = ()
_ZSTI_TOUCH_ONLY_FILE = 'keyboard-touch-only-v1'


def _zsti_touch_only():
    pass
    import os
    root = os.environ.get('TMPDIR')
    try:
        return bool(root) and os.path.isfile(os.path.join(root, _ZSTI_TOUCH_ONLY_FILE))
    except Exception:
        return False


def _zsti_press_point(renpy, event, pygame):
    pass
    if getattr(event, 'type', None) != getattr(pygame, 'MOUSEBUTTONDOWN', None):
        return None
    if getattr(event, 'button', 1) != 1:
        return None
    draw = getattr(getattr(renpy, 'display', None), 'draw', None)
    try:
        return draw.translate_point(*event.pos)
    except Exception:
        return None


def _zsti_virtual_rect(renpy, rect):
    pass





    draw = getattr(getattr(renpy, 'display', None), 'draw', None)
    try:
        x, y, w, h = rect
        scale = float(getattr(draw, 'draw_per_virt', 1.0) or 1.0)
    except Exception:
        return None
    if type(draw).__name__ != 'GLDraw' or scale <= 0:
        return (x, y, w, h)
    return (x / scale, y / scale, w / scale, h / scale)


def _zsti_button_at(renpy, rect, x, y):
    pass

    focus = getattr(getattr(renpy, 'display', None), 'focus', None)
    caret_x, caret_y = rect[0], rect[1]
    found = None
    for entry in list(getattr(focus, 'focus_list', None) or ()):
        try:
            fx, fy, fw, fh = (getattr(entry, name) for name in ('x', 'y', 'w', 'h'))
        except AttributeError:
            try:
                fx, fy, fw, fh = entry[2:6]
            except Exception:
                continue
        if None in (fx, fy, fw, fh) or not (fx <= x < fx + fw and fy <= y < fy + fh):
            continue
        if fx <= caret_x < fx + fw and fy <= caret_y < fy + fh:
            return 'field'
        found = 'other'
    return found


def _zsti_touches_field(renpy, rect, point):
    rect = _zsti_virtual_rect(renpy, rect)
    try:
        _, top, _, height = rect
        x, y = point
    except Exception:
        return False
    
    
    
    
    height = max(height, 1)
    if not top - height <= y < top + 2 * height:
        return False
    return _zsti_button_at(renpy, rect, x, y) != 'other'


def _zs_text_input_install(renpy):
    global _ZSTI_BINDINGS
    _zs_text_input_close()
    core = getattr(getattr(renpy, 'display', None), 'core', None)
    interface_type = getattr(core, 'Interface', None)
    pygame = getattr(core, 'pygame', None)
    key = getattr(pygame, 'key', None)
    owned = vars(interface_type) if isinstance(interface_type, type) else {}
    update = owned.get('update_text_rect')
    event_poll = owned.get('event_poll')
    event_wait = owned.get('event_wait')
    
    if not all(callable(value) for value in (
            update, event_poll, event_wait,
            getattr(key, 'start_text_input', None),
            getattr(key, 'has_screen_keyboard_support', None),
            getattr(key, 'is_screen_keyboard_shown', None))):
        return
    
    
    
    state = {'armed': False, 'shown': False, 'press': None}

    def keyboard_shown():
        try:
            return bool(key.has_screen_keyboard_support() and
                        key.is_screen_keyboard_shown())
        except Exception:
            return False

    def update_text_rect(interface, *args, **kwargs):
        store_rect = getattr(getattr(renpy, 'store', None), '_text_rect', None)
        rect = store_rect if store_rect is not None else interface.text_rect
        if rect is None or getattr(interface, 'touch_keyboard', False):
            
            
            state['armed'] = state['shown'] = False
            return update(interface, *args, **kwargs)
        if not interface.old_text_rect:
            
            
            
            
            press, state['press'] = state['press'], None
            state['shown'] = False
            field = _zsti_virtual_rect(renpy, rect)
            state['armed'] = (not _zsti_touch_only() or bool(
                press and field and _zsti_button_at(renpy, field, *press) == 'field'))
        if keyboard_shown():
            state['armed'] = state['shown'] = True
        elif state['shown']:
            state['armed'] = state['shown'] = False
        if state['armed']:
            return update(interface, *args, **kwargs)
        
        start = key.start_text_input
        key.start_text_input = lambda *args, **kwargs: None
        try:
            return update(interface, *args, **kwargs)
        finally:
            key.start_text_input = start

    def observe(interface, event):
        point = _zsti_press_point(renpy, event, pygame)
        if point is None or state['armed']:
            return event
        if not interface.old_text_rect:
            state['press'] = point
        elif _zsti_touches_field(renpy, interface.old_text_rect, point):
            state['armed'] = True
            try:
                key.start_text_input()
            except Exception:
                pass
            
            state['shown'] = keyboard_shown()
        return event

    def poll(interface, *args, **kwargs):
        return observe(interface, event_poll(interface, *args, **kwargs))

    def wait(interface, *args, **kwargs):
        return observe(interface, event_wait(interface, *args, **kwargs))

    bindings = ((interface_type, 'update_text_rect', update, update_text_rect),
                (interface_type, 'event_poll', event_poll, poll),
                (interface_type, 'event_wait', event_wait, wait))
    for owner, name, _, replacement in bindings:
        setattr(owner, name, replacement)
    _ZSTI_BINDINGS = bindings


def _zs_text_input_close():
    global _ZSTI_BINDINGS
    bindings, _ZSTI_BINDINGS = _ZSTI_BINDINGS, ()
    for owner, name, original, replacement in reversed(bindings):
        if vars(owner).get(name) is replacement:
            setattr(owner, name, original)
















_ZSAM_FILE = 'mute-game-audio-v1'
_ZSAM_VOLUME_FILE = 'master-volume-v1'
_ZSAM_BINDINGS = ()
_ZSAM_PERIODIC = None


def _zsam_requested():
    import os
    root = os.environ.get('TMPDIR')
    try:
        return bool(root) and os.path.isfile(os.path.join(root, _ZSAM_FILE))
    except Exception:
        return False


def _zsam_read_volume():
    import os
    root = os.environ.get('TMPDIR')
    if not root:
        return 1.0
    path = os.path.join(root, _ZSAM_VOLUME_FILE)
    try:
        if not os.path.isfile(path):
            return 1.0
        with open(path, 'r') as handle:
            value = float(handle.read().strip())
        if value != value:
            return 1.0
        return max(0.0, min(1.0, value))
    except Exception:
        return 1.0


def _zs_game_audio_mute_install(renpy):
    global _ZSAM_BINDINGS, _ZSAM_PERIODIC
    _zs_game_audio_mute_close()
    is_android = bool(getattr(renpy, 'android', False))
    if not is_android and not _zsam_requested():
        return
    audio = getattr(getattr(renpy, 'audio', None), 'audio', None)
    if audio is None:
        return
    namespace = vars(audio)
    backend = namespace.get('renpysound')
    if backend is None:
        backend = namespace.get('pss')
    set_volume = getattr(backend, 'set_volume', None)
    play = getattr(backend, 'play', None)
    queue = getattr(backend, 'queue', None)
    if not (callable(set_volume) and callable(play) and callable(queue)):
        return
    logged = []
    if not is_android:
        def silence(channel):
            set_volume(channel, 0.0)
            if not logged:
                logged.append(True)
                try:
                    renpy.display.log.write('ZScripter: game audio muted')
                except Exception:
                    pass

        def muted_set_volume(channel, volume, *args, **kwargs):
            return set_volume(channel, 0.0, *args, **kwargs)

        def muted_play(channel, *args, **kwargs):
            silence(channel)
            return play(channel, *args, **kwargs)

        def muted_queue(channel, *args, **kwargs):
            silence(channel)
            return queue(channel, *args, **kwargs)

        bindings = ((backend, 'set_volume', set_volume, muted_set_volume),
                    (backend, 'play', play, muted_play),
                    (backend, 'queue', queue, muted_queue))
        for owner, name, _, replacement in bindings:
            setattr(owner, name, replacement)
        _ZSAM_BINDINGS = bindings
        return

    import time
    channel_volumes = {}
    state = [0.0 if _zsam_requested() else _zsam_read_volume(), 0.0]

    def current_gain(force=False):
        now = time.time()
        if not force and (now - state[1]) < 0.05:
            return state[0]
        state[1] = now
        gain = 0.0 if _zsam_requested() else _zsam_read_volume()
        prev = state[0]
        state[0] = gain
        if abs(gain - prev) > 0.0005:
            for ch, base_vol in list(channel_volumes.items()):
                try:
                    set_volume(ch, max(0.0, min(1.0, base_vol * gain)))
                except Exception:
                    pass
            if gain <= 0.0 and not logged:
                logged.append(True)
                try:
                    renpy.display.log.write('ZScripter: game audio muted')
                except Exception:
                    pass
        return gain

    def scaled_set_volume(channel, volume, *args, **kwargs):
        try:
            base = max(0.0, min(1.0, float(volume)))
        except Exception:
            base = 1.0
        channel_volumes[channel] = base
        gain = current_gain(force=True)
        return set_volume(channel, max(0.0, min(1.0, base * gain)), *args, **kwargs)

    def scaled_play(channel, *args, **kwargs):
        if channel not in channel_volumes:
            channel_volumes[channel] = 1.0
        gain = current_gain(force=True)
        if gain < 0.999:
            try:
                set_volume(channel, max(0.0, min(1.0, channel_volumes[channel] * gain)))
            except Exception:
                pass
        return play(channel, *args, **kwargs)

    def scaled_queue(channel, *args, **kwargs):
        if channel not in channel_volumes:
            channel_volumes[channel] = 1.0
        gain = current_gain(force=True)
        if gain < 0.999:
            try:
                set_volume(channel, max(0.0, min(1.0, channel_volumes[channel] * gain)))
            except Exception:
                pass
        return queue(channel, *args, **kwargs)

    def periodic_poll():
        current_gain(force=False)

    bindings = ((backend, 'set_volume', set_volume, scaled_set_volume),
                (backend, 'play', play, scaled_play),
                (backend, 'queue', queue, scaled_queue))
    for owner, name, _, replacement in bindings:
        setattr(owner, name, replacement)
    _ZSAM_BINDINGS = bindings
    callbacks = getattr(getattr(renpy, 'config', None), 'periodic_callbacks', None)
    if isinstance(callbacks, list):
        callbacks.append(periodic_poll)
        _ZSAM_PERIODIC = (callbacks, periodic_poll)


def _zs_game_audio_mute_close():
    global _ZSAM_BINDINGS, _ZSAM_PERIODIC
    if _ZSAM_PERIODIC is not None:
        callbacks, callback = _ZSAM_PERIODIC
        _ZSAM_PERIODIC = None
        try:
            callbacks[:] = [item for item in callbacks if item is not callback]
        except Exception:
            pass
    bindings, _ZSAM_BINDINGS = _ZSAM_BINDINGS, ()
    for owner, name, original, replacement in reversed(bindings):
        if getattr(owner, name, None) is replacement:
            setattr(owner, name, original)
