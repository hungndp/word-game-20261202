// LETTERFALL word list: common English words, 3 to 8 letters, written for this game.
// One job: the dictionary every guess is checked against.
// (Raw hand-written list: it holds 109 repeats and 18 out-of-range entries;
// the game plays with the cleaned WORDS export below, never the raw list.)
const RAW_WORDS = [
  // ---- 3 letters ----
  'ace', 'act', 'add', 'age', 'ago', 'aid', 'aim', 'air', 'ale', 'all', 'and', 'ant', 'any', 'ape', 'apt', 'arc', 'are', 'arm', 'art', 'ash', 'ask', 'ate', 'axe',
  'bad', 'bag', 'bar', 'bat', 'bay', 'bed', 'bee', 'beg', 'bet', 'bib', 'big', 'bin', 'bit', 'bow', 'box', 'boy', 'bud', 'bug', 'bun', 'bus', 'but', 'buy',
  'cab', 'can', 'cap', 'car', 'cat', 'cod', 'cog', 'con', 'cop', 'cow', 'cox', 'cry', 'cub', 'cue', 'cup', 'cut',
  'dad', 'dam', 'day', 'den', 'dew', 'did', 'die', 'dig', 'dim', 'dip', 'doc', 'dog', 'dot', 'dry', 'dub', 'due', 'dug',
  'ear', 'eat', 'eel', 'egg', 'ego', 'elf', 'elk', 'elm', 'end', 'era', 'eve', 'ewe', 'eye',
  'fan', 'far', 'fat', 'fax', 'fed', 'fee', 'few', 'fig', 'fin', 'fir', 'fit', 'fix', 'flu', 'fly', 'fog', 'for', 'fox', 'fun', 'fur',
  'gap', 'gas', 'gem', 'get', 'gig', 'gin', 'god', 'got', 'gum', 'gun', 'gut', 'guy',
  'ham', 'has', 'hat', 'hay', 'hen', 'her', 'hey', 'hid', 'him', 'hip', 'his', 'hit', 'hog', 'hop', 'hot', 'how', 'hub', 'hue', 'hug', 'hut',
  'ice', 'ill', 'ink', 'inn', 'ion', 'its',
  'jam', 'jar', 'jaw', 'jay', 'jet', 'job', 'jog', 'joy',
  'key', 'kid', 'kin', 'kit',
  'lab', 'lad', 'lag', 'lap', 'law', 'lay', 'leg', 'let', 'lid', 'lie', 'lip', 'lit', 'log', 'lot', 'low',
  'mad', 'man', 'map', 'mat', 'may', 'men', 'met', 'mix', 'mob', 'mom', 'mud', 'mug',
  'nap', 'net', 'new', 'nil', 'nod', 'nor', 'not', 'now', 'nut',
  'oak', 'oar', 'oat', 'odd', 'off', 'oil', 'old', 'one', 'opt', 'orb', 'ore', 'our', 'out', 'owl', 'own',
  'pad', 'pal', 'pan', 'par', 'pat', 'paw', 'pay', 'pea', 'pen', 'per', 'pet', 'pie', 'pig', 'pin', 'pit', 'pod', 'pop', 'pot', 'pry', 'pub', 'pun', 'pup', 'put',
  'rag', 'ram', 'ran', 'rap', 'rat', 'raw', 'ray', 'red', 'rib', 'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'rot', 'row', 'rub', 'rug', 'rum', 'run',
  'sad', 'sap', 'sat', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'she', 'shy', 'sir', 'sit', 'six', 'ski', 'sky', 'sob', 'son', 'sop', 'sow', 'soy', 'spa', 'spy', 'sub', 'sum', 'sun',
  'tab', 'tag', 'tan', 'tap', 'tar', 'tea', 'ten', 'the', 'tie', 'tin', 'tip', 'toe', 'ton', 'top', 'toy', 'try', 'tub', 'tug', 'two',
  'use',
  'van', 'vat', 'vet', 'via', 'vow',
  'war', 'was', 'way', 'web', 'wed', 'wet', 'who', 'why', 'win', 'wit', 'won', 'woo',
  'yak', 'yam', 'yap', 'yaw', 'yea', 'yen', 'yes', 'yet', 'yew', 'you',
  'zap', 'zen', 'zip', 'zoo',
  // ---- longer words, A–M ----
  'able', 'acid', 'aged', 'also', 'alto', 'alum', 'amid', 'ammo', 'amok', 'anal', 'apex', 'arch', 'area', 'army', 'atom', 'aunt', 'aura', 'auto', 'avid', 'away', 'axis',
  'baby', 'back', 'bail', 'bait', 'bake', 'bald', 'ball', 'band', 'bang', 'bank', 'bare', 'bark', 'barn', 'base', 'bash', 'bass', 'bath', 'beam', 'bean', 'bear', 'beat', 'beef', 'been', 'beer', 'bell', 'belt', 'bend', 'bent', 'best', 'beta', 'bill', 'bind', 'bird', 'bite', 'blew', 'blob', 'blog', 'blow', 'blue', 'blur', 'boar', 'boat', 'body', 'boil', 'bold', 'bolt', 'bomb', 'bond', 'bone', 'book', 'boom', 'boon', 'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'bulk', 'bull', 'bump', 'bunk', 'burn', 'bust', 'busy', 'butt', 'buzz',
  'cage', 'cake', 'calf', 'call', 'calm', 'came', 'camp', 'cane', 'cape', 'card', 'care', 'cart', 'case', 'cash', 'cast', 'cave', 'cell', 'cent', 'chap', 'char', 'chat', 'chef', 'chew', 'chin', 'chip', 'chop', 'cite', 'city', 'clad', 'clam', 'clan', 'clap', 'claw', 'clay', 'clip', 'club', 'clue', 'coal', 'coat', 'code', 'coil', 'coin', 'cold', 'colt', 'coma', 'comb', 'come', 'cook', 'cool', 'cope', 'copy', 'cord', 'core', 'cork', 'corn', 'cost', 'cozy', 'crab', 'crew', 'crib', 'crop', 'crow', 'cruel', 'cube', 'cult', 'curb', 'cure', 'curl', 'cute',
  'damp', 'dare', 'dark', 'dart', 'dash', 'data', 'date', 'dawn', 'days', 'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deem', 'deep', 'deer', 'demo', 'dent', 'deny', 'desk', 'dial', 'dice', 'died', 'diet', 'digs', 'dime', 'dine', 'ding', 'dirt', 'dish', 'dive', 'dock', 'does', 'doll', 'dome', 'done', 'doom', 'door', 'dose', 'dots', 'dove', 'down', 'doze', 'drag', 'draw', 'drew', 'drip', 'drop', 'drum', 'duck', 'dude', 'dull', 'dumb', 'dump', 'dune', 'dusk', 'dust', 'duty',
  'each', 'eager', 'eagle', 'early', 'earn', 'earth', 'ease', 'east', 'easy', 'eaten', 'eats', 'echo', 'edge', 'edit', 'eels', 'eggs', 'eight', 'elbow', 'elder', 'elect', 'elfin', 'elite', 'else', 'ember', 'emit', 'empty', 'enjoy', 'envy', 'epic', 'era', 'error', 'essay', 'even', 'ever', 'every', 'evil', 'exact', 'exam', 'exit', 'eyes',
  'face', 'fact', 'fade', 'fail', 'faint', 'fair', 'faith', 'fall', 'false', 'fame', 'fancy', 'farm', 'fast', 'fate', 'fear', 'feast', 'feat', 'feed', 'feel', 'feet', 'fell', 'felt', 'fence', 'ferry', 'fetch', 'fever', 'few', 'fibre', 'field', 'fierce', 'fifth', 'fifty', 'fight', 'file', 'fill', 'film', 'final', 'find', 'fine', 'finger', 'finish', 'fire', 'firm', 'first', 'fish', 'fist', 'fit', 'five', 'fix', 'flag', 'flame', 'flash', 'flat', 'flaw', 'flea', 'fled', 'fleet', 'flesh', 'flew', 'flex', 'flight', 'fling', 'flint', 'flip', 'float', 'flock', 'flood', 'floor', 'flour', 'flow', 'fluent', 'fluid', 'flush', 'flute', 'fly', 'foam', 'focus', 'fog', 'foil', 'fold', 'folk', 'follow', 'fond', 'food', 'fool', 'foot', 'for', 'force', 'ford', 'forest', 'forge', 'forget', 'fork', 'form', 'fort', 'forth', 'fortune', 'forty', 'forum', 'forward', 'found', 'fox', 'frame', 'frank', 'free', 'freeze', 'fresh', 'friend', 'frog', 'from', 'front', 'frost', 'frown', 'fruit', 'fuel', 'full', 'fun', 'fund', 'funny', 'fur', 'fury',
  'gain', 'gala', 'game', 'gap', 'garage', 'garden', 'gas', 'gate', 'gather', 'gave', 'gaze', 'gear', 'gem', 'gender', 'gene', 'gentle', 'genuine', 'gesture', 'ghost', 'giant', 'gift', 'giggle', 'girl', 'give', 'glad', 'glance', 'glass', 'gleam', 'glide', 'global', 'glory', 'glove', 'glow', 'glue', 'goal', 'goat', 'gold', 'golf', 'gone', 'good', 'goose', 'gorgeous', 'gossip', 'got', 'govern', 'grab', 'grace', 'grade', 'grain', 'grand', 'grant', 'grape', 'graph', 'grasp', 'grass', 'grateful', 'grave', 'gray', 'great', 'green', 'greet', 'grey', 'grid', 'grief', 'grin', 'grind', 'grip', 'grit', 'groan', 'groom', 'ground', 'group', 'grow', 'growth', 'guard', 'guess', 'guest', 'guide', 'guilt', 'guitar', 'gulf', 'gun', 'gut',
  'habit', 'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happy', 'hard', 'harm', 'harsh', 'harvest', 'hat', 'hate', 'have', 'hawk', 'hazard', 'head', 'heal', 'health', 'hear', 'heart', 'heat', 'heaven', 'heavy', 'heel', 'height', 'held', 'hell', 'hello', 'help', 'hence', 'herb', 'here', 'hero', 'hers', 'hide', 'high', 'hill', 'hint', 'hip', 'hire', 'his', 'history', 'hit', 'hobby', 'hold', 'hole', 'holiday', 'hollow', 'holy', 'home', 'honest', 'honey', 'honor', 'hook', 'hope', 'horizon', 'horn', 'horse', 'host', 'hot', 'hotel', 'hour', 'house', 'how', 'huge', 'human', 'humor', 'hunt', 'hurry', 'hurt', 'husband', 'hut',
  'ice', 'icon', 'idea', 'ideal', 'identify', 'idle', 'if', 'ignore', 'ill', 'image', 'imagine', 'impact', 'imply', 'import', 'impose', 'impress', 'improve', 'inch', 'incident', 'include', 'income', 'indeed', 'index', 'indoor', 'infant', 'inform', 'injury', 'inner', 'input', 'insect', 'inside', 'insist', 'inspire', 'install', 'instead', 'insult', 'intact', 'intend', 'intense', 'interest', 'into', 'invent', 'invite', 'involve', 'iron', 'island', 'issue', 'it', 'item', 'its', 'itself',
  'jacket', 'jail', 'jam', 'january', 'jazz', 'jealous', 'jeans', 'jelly', 'jewel', 'job', 'join', 'joint', 'joke', 'journal', 'journey', 'joy', 'judge', 'juice', 'july', 'jump', 'june', 'jungle', 'junior', 'junk', 'just', 'justice', 'justify',
  'keen', 'keep', 'key', 'kick', 'kid', 'kill', 'kind', 'king', 'kiss', 'kitchen', 'knee', 'knife', 'knock', 'know', 'knowledge',
  'label', 'labor', 'lack', 'ladder', 'lady', 'lake', 'lamp', 'land', 'lane', 'language', 'lap', 'large', 'laser', 'last', 'late', 'laugh', 'launch', 'law', 'lawn', 'layer', 'lazy', 'lead', 'leaf', 'league', 'lean', 'learn', 'least', 'leather', 'leave', 'lecture', 'left', 'leg', 'legal', 'lemon', 'lend', 'length', 'lens', 'less', 'lesson', 'let', 'letter', 'level', 'liberal', 'library', 'lid', 'lie', 'life', 'lift', 'light', 'like', 'likely', 'limb', 'limit', 'line', 'link', 'lion', 'lip', 'liquid', 'list', 'listen', 'little', 'live', 'load', 'loan', 'local', 'lock', 'log', 'logic', 'lonely', 'long', 'look', 'loose', 'lord', 'lose', 'loss', 'lost', 'lot', 'loud', 'love', 'low', 'loyal', 'luck', 'luggage', 'lunch', 'lung',
  'machine', 'mad', 'made', 'magic', 'mail', 'main', 'major', 'make', 'male', 'mall', 'mammal', 'man', 'manage', 'manner', 'many', 'map', 'march', 'mark', 'market', 'marry', 'mars', 'marvel', 'mask', 'mass', 'master', 'match', 'mate', 'math', 'matter', 'may', 'maybe', 'mayor', 'meal', 'mean', 'measure', 'meat', 'media', 'medical', 'meet', 'melody', 'melt', 'member', 'memory', 'mental', 'mention', 'menu', 'mercy', 'mere', 'merit', 'merry', 'mess', 'metal', 'method', 'middle', 'might', 'mild', 'mile', 'milk', 'mill', 'mind', 'mine', 'minor', 'minute', 'mirror', 'miss', 'mist', 'mistake', 'mix', 'mode', 'model', 'modern', 'modest', 'mom', 'moment', 'money', 'monkey', 'month', 'mood', 'moon', 'moral', 'more', 'morning', 'most', 'mother', 'motion', 'motor', 'mount', 'mouse', 'mouth', 'move', 'movie', 'much', 'mud', 'multiple', 'murder', 'muscle', 'museum', 'music', 'must', 'mutual', 'my', 'myself', 'mystery', 'myth',
  // ---- longer words, N–Z ----
  'nail', 'name', 'narrow', 'nation', 'native', 'nature', 'near', 'nearly', 'neat', 'neck', 'need', 'needle', 'neglect', 'neighbor', 'neither', 'nerve', 'nest', 'never', 'news', 'next', 'nice', 'night', 'nine', 'no', 'noble', 'noise', 'none', 'noon', 'nor', 'normal', 'north', 'nose', 'note', 'nothing', 'notice', 'notion', 'novel', 'now', 'number', 'nurse',
  'oak', 'oasis', 'obey', 'object', 'obscure', 'observe', 'obtain', 'obvious', 'occasion', 'ocean', 'odd', 'odor', 'off', 'offer', 'office', 'officer', 'often', 'oil', 'okay', 'old', 'olive', 'olympic', 'on', 'once', 'one', 'onion', 'only', 'open', 'opera', 'opinion', 'oppose', 'option', 'orange', 'orbit', 'order', 'ordinary', 'organ', 'origin', 'other', 'ought', 'our', 'out', 'outer', 'outline', 'output', 'outside', 'oven', 'over', 'owe', 'own', 'owner', 'oxygen',
  'pace', 'pack', 'page', 'pain', 'paint', 'pair', 'palace', 'pale', 'palm', 'pan', 'panel', 'panic', 'paper', 'parade', 'parcel', 'pardon', 'parent', 'park', 'part', 'party', 'pass', 'past', 'paste', 'path', 'patient', 'pattern', 'pause', 'pay', 'peace', 'peach', 'peak', 'pear', 'pearl', 'peasant', 'pen', 'pencil', 'people', 'pepper', 'perfect', 'perform', 'perhaps', 'period', 'permit', 'person', 'pet', 'phase', 'phone', 'photo', 'phrase', 'physical', 'piano', 'pick', 'picture', 'piece', 'pig', 'pile', 'pilot', 'pin', 'pink', 'pint', 'pipe', 'pitch', 'pity', 'place', 'plain', 'plan', 'plane', 'planet', 'plant', 'plastic', 'plate', 'play', 'pleasant', 'please', 'pleasure', 'plenty', 'plot', 'plug', 'plunge', 'plus', 'pocket', 'poem', 'poet', 'poetry', 'point', 'poison', 'pole', 'police', 'policy', 'polish', 'polite', 'pool', 'poor', 'popular', 'port', 'pose', 'position', 'positive', 'possess', 'post', 'pot', 'potato', 'pound', 'pour', 'powder', 'power', 'praise', 'pray', 'precise', 'predict', 'prefer', 'prepare', 'present', 'press', 'pressure', 'pretty', 'prevent', 'price', 'pride', 'priest', 'prime', 'print', 'prior', 'prison', 'private', 'prize', 'problem', 'proceed', 'produce', 'product', 'profit', 'program', 'project', 'promise', 'prompt', 'proof', 'proper', 'propose', 'protect', 'proud', 'prove', 'provide', 'public', 'pull', 'pulse', 'pump', 'punch', 'punish', 'pure', 'purple', 'purpose', 'push', 'put', 'puzzle',
  'quality', 'quarter', 'queen', 'question', 'quick', 'quiet', 'quite',
  'rabbit', 'race', 'radio', 'rage', 'rail', 'rain', 'raise', 'range', 'rank', 'rapid', 'rare', 'rate', 'rather', 'raw', 'reach', 'react', 'read', 'ready', 'real', 'realize', 'really', 'reason', 'receive', 'recent', 'recipe', 'reckon', 'record', 'red', 'reduce', 'refer', 'reflect', 'reform', 'refuse', 'regard', 'region', 'regret', 'regular', 'reject', 'relate', 'relax', 'release', 'relevant', 'relief', 'religion', 'rely', 'remain', 'remark', 'remember', 'remind', 'remote', 'remove', 'rent', 'repair', 'repeat', 'replace', 'reply', 'report', 'represent', 'require', 'rescue', 'research', 'reserve', 'resist', 'resolve', 'respect', 'respond', 'rest', 'result', 'retain', 'retire', 'return', 'reveal', 'review', 'reward', 'rice', 'rich', 'ride', 'right', 'ring', 'rise', 'risk', 'river', 'road', 'roar', 'rock', 'rocket', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rose', 'rough', 'round', 'route', 'royal', 'rub', 'rude', 'rug', 'ruin', 'rule', 'run', 'rural', 'rush', 'rust',
  'sacred', 'sad', 'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand', 'satellite', 'satisfy', 'sauce', 'save', 'say', 'scale', 'scan', 'scar', 'scare', 'scene', 'scheme', 'school', 'science', 'score', 'scout', 'scrap', 'scream', 'screen', 'script', 'sea', 'search', 'season', 'seat', 'second', 'secret', 'section', 'secure', 'see', 'seed', 'seek', 'seem', 'select', 'self', 'sell', 'send', 'sense', 'sentence', 'separate', 'series', 'serious', 'serve', 'set', 'settle', 'seven', 'several', 'severe', 'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp', 'she', 'sheep', 'sheet', 'shelf', 'shell', 'shelter', 'shield', 'shift', 'shine', 'ship', 'shirt', 'shock', 'shoe', 'shoot', 'shop', 'shore', 'short', 'should', 'shoulder', 'shout', 'show', 'shower', 'shut', 'sick', 'side', 'sight', 'sign', 'signal', 'silent', 'silk', 'silly', 'silver', 'similar', 'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister', 'sit', 'site', 'situation', 'six', 'size', 'skill', 'skin', 'skirt', 'sky', 'sleep', 'slice', 'slide', 'slight', 'slip', 'slope', 'slow', 'small', 'smart', 'smell', 'smile', 'smoke', 'smooth', 'snake', 'snow', 'so', 'soap', 'social', 'society', 'sock', 'soft', 'soil', 'solar', 'soldier', 'solid', 'solve', 'some', 'son', 'song', 'soon', 'sore', 'sorry', 'sort', 'soul', 'sound', 'soup', 'source', 'south', 'space', 'spare', 'speak', 'special', 'speech', 'speed', 'spell', 'spend', 'sphere', 'spill', 'spin', 'spirit', 'spite', 'split', 'spoil', 'spoke', 'spoon', 'sport', 'spot', 'spray', 'spread', 'spring', 'square', 'stable', 'staff', 'stage', 'stair', 'stamp', 'stand', 'star', 'start', 'state', 'station', 'stay', 'steady', 'steak', 'steal', 'steam', 'steel', 'steep', 'steer', 'stem', 'step', 'stick', 'still', 'sting', 'stir', 'stock', 'stone', 'stood', 'stop', 'store', 'storm', 'story', 'stove', 'straight', 'strange', 'stream', 'street', 'stress', 'stretch', 'strict', 'strike', 'string', 'strip', 'stroke', 'strong', 'struggle', 'student', 'studio', 'study', 'stuff', 'stupid', 'style', 'subject', 'submit', 'subtle', 'succeed', 'such', 'sudden', 'suffer', 'sugar', 'suggest', 'suit', 'summer', 'sun', 'super', 'supply', 'support', 'suppose', 'sure', 'surface', 'surprise', 'surround', 'survey', 'survive', 'suspect', 'swallow', 'swear', 'sweat', 'sweep', 'sweet', 'swell', 'swim', 'swing', 'switch', 'sword', 'symbol', 'system',
  'table', 'tail', 'take', 'tale', 'talk', 'tall', 'tank', 'tape', 'target', 'task', 'taste', 'tax', 'tea', 'teach', 'team', 'tear', 'technical', 'tell', 'temper', 'temple', 'tend', 'tennis', 'tense', 'tent', 'term', 'terrible', 'test', 'text', 'than', 'thank', 'that', 'the', 'their', 'them', 'theme', 'then', 'theory', 'there', 'these', 'they', 'thick', 'thin', 'thing', 'think', 'third', 'this', 'thorough', 'those', 'though', 'thought', 'thousand', 'threat', 'three', 'throat', 'through', 'throw', 'thumb', 'thus', 'ticket', 'tide', 'tie', 'tight', 'till', 'time', 'tin', 'tiny', 'tip', 'tired', 'tissue', 'title', 'to', 'toast', 'today', 'toe', 'together', 'toilet', 'token', 'told', 'tomato', 'tomorrow', 'ton', 'tone', 'tongue', 'tonight', 'too', 'tool', 'tooth', 'top', 'topic', 'total', 'touch', 'tough', 'tour', 'toward', 'tower', 'town', 'toy', 'trace', 'track', 'trade', 'tradition', 'traffic', 'trail', 'train', 'transfer', 'travel', 'tray', 'treat', 'tree', 'trend', 'trial', 'tribe', 'trick', 'trip', 'troop', 'trouble', 'truck', 'true', 'truly', 'trust', 'truth', 'try', 'tube', 'tune', 'turn', 'twice', 'twin', 'two', 'type', 'typical',
  'ugly', 'ultimate', 'unable', 'uncle', 'under', 'understand', 'unit', 'unite', 'universe', 'unless', 'until', 'up', 'upon', 'upper', 'upset', 'urban', 'urge', 'us', 'use', 'used', 'useful', 'usual', 'usually',
  'valley', 'valuable', 'value', 'van', 'various', 'vary', 'vast', 'vegetable', 'vehicle', 'venture', 'verb', 'verse', 'very', 'vessel', 'veteran', 'via', 'victim', 'victory', 'video', 'view', 'village', 'violin', 'virtual', 'virus', 'visible', 'vision', 'visit', 'visual', 'voice', 'volume', 'vote',
  'wage', 'wait', 'wake', 'walk', 'wall', 'wander', 'want', 'war', 'warm', 'warn', 'wash', 'waste', 'watch', 'water', 'wave', 'way', 'weak', 'wealth', 'wear', 'weather', 'web', 'wedding', 'week', 'weep', 'weigh', 'weird', 'welcome', 'well', 'west', 'wet', 'whale', 'what', 'wheat', 'wheel', 'when', 'where', 'which', 'while', 'whisper', 'white', 'who', 'whole', 'why', 'wide', 'wife', 'wild', 'will', 'win', 'wind', 'window', 'wine', 'wing', 'winner', 'winter', 'wipe', 'wire', 'wisdom', 'wise', 'wish', 'with', 'within', 'without', 'witness', 'wolf', 'woman', 'wonder', 'wood', 'wooden', 'wool', 'word', 'work', 'world', 'worry', 'worth', 'would', 'wound', 'wrap', 'write', 'writer', 'wrong',
  'yard', 'year', 'yellow', 'yes', 'yesterday', 'yet', 'yield', 'you', 'young', 'your', 'youth',
  'zero', 'zone', 'zoo',
];

// The game plays with the CLEANED list: duplicates removed and out-of-range
// entries dropped (a cold grade found 109 duplicates + 18 two-letter /
// 9–10-letter entries in the raw hand-written list). 1,919 usable words.
export const WORDS = [...new Set(RAW_WORDS.filter((w) => w.length >= 3 && w.length <= 8))];

export const WORD_SET = new Set(WORDS.map((w) => w.toUpperCase()));

export function isWord(word) {
  return word.length >= 3 && word.length <= 8 && WORD_SET.has(word.toUpperCase());
}

/** All list words starting with `letter` (for the link-letter hint and the dealer). */
export function wordsStartingWith(letter) {
  const upper = letter.toUpperCase();
  return WORDS.filter((w) => w[0].toUpperCase() === upper);
}

/** A link letter no word starts with (X in this list) is a dead end: the next
 * word starts a fresh chain with no penalty, instead of trapping the player. */
export function isDeadEnd(letter) {
  return wordsStartingWith(letter).length === 0;
}

/** Words exactly one letter short of being spellable from `rack` (counting
 * multiplicities): the rain can complete one of these. When `firstLetter` is
 * given, only words starting with it count — the rain then feeds the chain. */
export function oneLetterShort(rack, firstLetter = null) {
  const counts = {};
  for (const ch of rack) counts[ch] = (counts[ch] ?? 0) + 1;
  const missing = [];
  const pool = firstLetter
    ? WORDS.filter((w) => w[0].toUpperCase() === firstLetter.toUpperCase())
    : WORDS;
  for (const w of pool) {
    if (w.length < 3 || w.length > 8) continue;
    const need = {};
    let short = 0;
    let miss = null;
    for (const ch of w.toUpperCase()) {
      need[ch] = (need[ch] ?? 0) + 1;
      if (need[ch] > (counts[ch] ?? 0)) { short += 1; miss = ch; }
    }
    if (short === 1) missing.push(miss);
  }
  // A chain letter with no one-short word falls back to any helpful letter.
  if (!missing.length && firstLetter) return oneLetterShort(rack, null);
  return missing;
}

