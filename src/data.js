// 29 chữ cái tiếng Việt chuẩn Bộ GD&ĐT (GDPT 2018) + Ghép vần 3 cấp độ + 3 dạng bài tập tương tác

export const VI_ALPHABET = [
  { key: 'a', upper: 'A', lower: 'a', name: 'a', word: 'Quả na', emoji: '🍈' },
  { key: 'aw', upper: 'Ă', lower: 'ă', name: 'á', word: 'Mặt trăng', emoji: '🌙' },
  { key: 'aa', upper: 'Â', lower: 'â', name: 'ớ', word: 'Cái cân', emoji: '⚖️' },
  { key: 'b', upper: 'B', lower: 'b', name: 'bờ', word: 'Quả bóng', emoji: '⚽' },
  { key: 'c', upper: 'C', lower: 'c', name: 'cờ', word: 'Con cá', emoji: '🐟' },
  { key: 'd', upper: 'D', lower: 'd', name: 'dờ', word: 'Quả dưa hấu', emoji: '🍉' },
  { key: 'dd', upper: 'Đ', lower: 'đ', name: 'đờ', word: 'Đèn ông sao', emoji: '🏮' },
  { key: 'e', upper: 'E', lower: 'e', name: 'e', word: 'Em bé', emoji: '👶' },
  { key: 'ee', upper: 'Ê', lower: 'ê', name: 'ê', word: 'Con ếch', emoji: '🐸' },
  { key: 'g', upper: 'G', lower: 'g', name: 'gờ', word: 'Con gà', emoji: '🐔' },
  { key: 'h', upper: 'H', lower: 'h', name: 'hờ', word: 'Bông hoa', emoji: '🌸' },
  { key: 'i', upper: 'I', lower: 'i', name: 'i', word: 'Viên bi', emoji: '🔮' },
  { key: 'k', upper: 'K', lower: 'k', name: 'ca', word: 'Cây kem', emoji: '🍦' },
  { key: 'l', upper: 'L', lower: 'l', name: 'lờ', word: 'Chiếc lá', emoji: '🍃' },
  { key: 'm', upper: 'M', lower: 'm', name: 'mờ', word: 'Con mèo', emoji: '🐱' },
  { key: 'n', upper: 'N', lower: 'n', name: 'nờ', word: 'Cái nơ', emoji: '🎀' },
  { key: 'o', upper: 'O', lower: 'o', name: 'o', word: 'Con ong', emoji: '🐝' },
  { key: 'oo', upper: 'Ô', lower: 'ô', name: 'ô', word: 'Cái ô', emoji: '☂️' },
  { key: 'ow', upper: 'Ơ', lower: 'ơ', name: 'ơ', word: 'Quả bơ', emoji: '🥑' },
  { key: 'p', upper: 'P', lower: 'p', name: 'pờ', word: 'Đèn pin', emoji: '🔦' },
  { key: 'q', upper: 'Q', lower: 'q', name: 'cu', word: 'Hộp quà', emoji: '🎁' },
  { key: 'r', upper: 'R', lower: 'r', name: 'rờ', word: 'Con rùa', emoji: '🐢' },
  { key: 's', upper: 'S', lower: 's', name: 'sờ', word: 'Con sóc', emoji: '🐿️' },
  { key: 't', upper: 'T', lower: 't', name: 'tờ', word: 'Quả táo', emoji: '🍎' },
  { key: 'u', upper: 'U', lower: 'u', name: 'u', word: 'Quả đu đủ', emoji: '🥭' },
  { key: 'uw', upper: 'Ư', lower: 'ư', name: 'ư', word: 'Sư tử', emoji: '🦁' },
  { key: 'v', upper: 'V', lower: 'v', name: 'vờ', word: 'Con vịt', emoji: '🦆' },
  { key: 'x', upper: 'X', lower: 'x', name: 'xờ', word: 'Xe đạp', emoji: '🚲' },
  { key: 'y', upper: 'Y', lower: 'y', name: 'i dài', word: 'Y tá', emoji: '🩺' },
];

// CẤP ĐỘ 1 (GDPT 2018): Phụ âm đơn + Nguyên âm đơn + 6 thanh điệu (đọc đánh vần chuẩn âm chính)
export const TONE_FAMILIES = [
  {
    id: 'ba',
    label: 'b + a',
    items: [
      { key: 't-ba', word: 'ba', spell: 'bờ a ba', tone: 'Thanh ngang', meaning: '👨 Ba (bố)', tts: 'bờ a ba. ba.' },
      { key: 't-ba-huyen', word: 'bà', spell: 'bờ a ba huyền bà', tone: 'Dấu huyền (`)', meaning: '👵 Bà ngoại', tts: 'bờ a ba huyền bà. bà ngoại.' },
      { key: 't-ba-sac', word: 'bá', spell: 'bờ a ba sắc bá', tone: 'Dấu sắc (´)', meaning: '🌳 Cây bá', tts: 'bờ a ba sắc bá. cây bá.' },
      { key: 't-ba-hoi', word: 'bả', spell: 'bờ a ba hỏi bả', tone: 'Dấu hỏi (ˀ)', meaning: '✨ Tiếng bả', tts: 'bờ a ba hỏi bả. bả.' },
      { key: 't-ba-nga', word: 'bã', spell: 'bờ a ba ngã bã', tone: 'Dấu ngã (~)', meaning: '🍵 Bã trà', tts: 'bờ a ba ngã bã. bã trà.' },
      { key: 't-ba-nang', word: 'bạ', spell: 'bờ a ba nặng bạ', tone: 'Dấu nặng (.)', meaning: '📖 Danh bạ', tts: 'bờ a ba nặng bạ. danh bạ.' },
    ],
  },
  {
    id: 'ca',
    label: 'c + a',
    items: [
      { key: 't-ca', word: 'ca', spell: 'cờ a ca', tone: 'Thanh ngang', meaning: '🎵 Ca hát', tts: 'cờ a ca. ca hát.' },
      { key: 't-ca-huyen', word: 'cà', spell: 'cờ a ca huyền cà', tone: 'Dấu huyền (`)', meaning: '🍅 Quả cà', tts: 'cờ a ca huyền cà. quả cà.' },
      { key: 't-ca-sac', word: 'cá', spell: 'cờ a ca sắc cá', tone: 'Dấu sắc (´)', meaning: '🐟 Con cá', tts: 'cờ a ca sắc cá. con cá.' },
      { key: 't-ca-hoi', word: 'cả', spell: 'cờ a ca hỏi cả', tone: 'Dấu hỏi (ˀ)', meaning: '🏠 Cả nhà', tts: 'cờ a ca hỏi cả. cả nhà.' },
    ],
  },
  {
    id: 'co',
    label: 'c + o',
    items: [
      { key: 't-co', word: 'co', spell: 'cờ o co', tone: 'Thanh ngang', meaning: '💪 Co tay', tts: 'cờ o co. co tay.' },
      { key: 't-co-huyen', word: 'cò', spell: 'cờ o co huyền cò', tone: 'Dấu huyền (`)', meaning: '🕊️ Con cò', tts: 'cờ o co huyền cò. con cò.' },
      { key: 't-co-sac', word: 'có', spell: 'cờ o co sắc có', tone: 'Dấu sắc (´)', meaning: '✅ Có mặt', tts: 'cờ o co sắc có. có mặt.' },
      { key: 't-co-hoi', word: 'cỏ', spell: 'cờ o co hỏi cỏ', tone: 'Dấu hỏi (ˀ)', meaning: '🌿 Bãi cỏ', tts: 'cờ o co hỏi cỏ. bãi cỏ.' },
      { key: 't-co-nang', word: 'cọ', spell: 'cờ o co nặng cọ', tone: 'Dấu nặng (.)', meaning: '🖌️ Cây cọ', tts: 'cờ o co nặng cọ. cây cọ.' },
    ],
  },
  {
    id: 'be',
    label: 'b + e',
    items: [
      { key: 't-be', word: 'be', spell: 'bờ e be', tone: 'Thanh ngang', meaning: '🐐 Kêu be be', tts: 'bờ e be. kêu be be.' },
      { key: 't-be-huyen', word: 'bè', spell: 'bờ e be huyền bè', tone: 'Dấu huyền (`)', meaning: '⛵ Cái bè', tts: 'bờ e be huyền bè. cái bè.' },
      { key: 't-be-sac', word: 'bé', spell: 'bờ e be sắc bé', tone: 'Dấu sắc (´)', meaning: '👶 Em bé', tts: 'bờ e be sắc bé. em bé.' },
      { key: 't-be-hoi', word: 'bẻ', spell: 'bờ e be hỏi bẻ', tone: 'Dấu hỏi (ˀ)', meaning: '🌽 Bẻ bắp', tts: 'bờ e be hỏi bẻ. bẻ bắp.' },
    ],
  },
  {
    id: 'me',
    label: 'm + e',
    items: [
      { key: 't-me', word: 'me', spell: 'mờ e me', tone: 'Thanh ngang', meaning: '🌿 Quả me', tts: 'mờ e me. quả me.' },
      { key: 't-me-huyen', word: 'mè', spell: 'mờ e me huyền mè', tone: 'Dấu huyền (`)', meaning: '🐟 Cá mè', tts: 'mờ e me huyền mè. cá mè.' },
      { key: 't-me-nang', word: 'mẹ', spell: 'mờ e me nặng mẹ', tone: 'Dấu nặng (.)', meaning: '💛 Mẹ yêu', tts: 'mờ e me nặng mẹ. mẹ yêu.' },
    ],
  },
  {
    id: 'bo',
    label: 'b + o',
    items: [
      { key: 't-bo', word: 'bo', spell: 'bờ o bo', tone: 'Thanh ngang', meaning: '👦 Bé Bo', tts: 'bờ o bo. bé Bo.' },
      { key: 't-bo-huyen', word: 'bò', spell: 'bờ o bo huyền bò', tone: 'Dấu huyền (`)', meaning: '🐄 Con bò', tts: 'bờ o bo huyền bò. con bò.' },
      { key: 't-bo-sac', word: 'bó', spell: 'bờ o bo sắc bó', tone: 'Dấu sắc (´)', meaning: '💐 Bó hoa', tts: 'bờ o bo sắc bó. bó hoa.' },
      { key: 't-bo-nang', word: 'bọ', spell: 'bờ o bo nặng bọ', tone: 'Dấu nặng (.)', meaning: '🐞 Bọ rùa', tts: 'bờ o bo nặng bọ. bọ rùa.' },
    ],
  },
  {
    id: 'la',
    label: 'l + a',
    items: [
      { key: 't-la', word: 'la', spell: 'lờ a la', tone: 'Thanh ngang', meaning: '🎵 Nốt la', tts: 'lờ a la. nốt la.' },
      { key: 't-la-huyen', word: 'là', spell: 'lờ a la huyền là', tone: 'Dấu huyền (`)', meaning: '👔 Bàn là', tts: 'lờ a la huyền là. bàn là.' },
      { key: 't-la-sac', word: 'lá', spell: 'lờ a la sắc lá', tone: 'Dấu sắc (´)', meaning: '🍃 Chiếc lá', tts: 'lờ a la sắc lá. chiếc lá.' },
      { key: 't-la-nang', word: 'lạ', spell: 'lờ a la nặng lạ', tone: 'Dấu nặng (.)', meaning: '✨ Điều lạ', tts: 'lờ a la nặng lạ. điều lạ.' },
    ],
  },
  {
    id: 'bi',
    label: 'b + i',
    items: [
      { key: 't-bi', word: 'bi', spell: 'bờ i bi', tone: 'Thanh ngang', meaning: '🔮 Viên bi', tts: 'bờ i bi. viên bi.' },
      { key: 't-bi-huyen', word: 'bì', spell: 'bờ i bi huyền bì', tone: 'Dấu huyền (`)', meaning: '✉️ Bì thư', tts: 'bờ i bi huyền bì. bì thư.' },
      { key: 't-bi-sac', word: 'bí', spell: 'bờ i bi sắc bí', tone: 'Dấu sắc (´)', meaning: '🎃 Quả bí đỏ', tts: 'bờ i bi sắc bí. quả bí đỏ.' },
    ],
  },
];

// CẤP ĐỘ 2 (GDPT 2018): 11 Phụ âm ghép chuẩn Tiếng Việt 1
export const DIGRAPHS = [
  { key: 'dg-ch', sound: 'ch', read: 'chờ', example: 'Con chó', emoji: '🐶', tts: 'Âm chờ. chờ o cho sắc chó. con chó.' },
  { key: 'dg-gh', sound: 'gh', read: 'gờ ghép', example: 'Cái ghế', emoji: '🪑', tts: 'Âm gờ ghép. gờ ê ghê sắc ghế. cái ghế.' },
  { key: 'dg-gi', sound: 'gi', read: 'giờ', example: 'Cái giỏ', emoji: '🧺', tts: 'Âm giờ. giờ o gio hỏi giỏ. cái giỏ.' },
  { key: 'dg-kh', sound: 'kh', read: 'khờ', example: 'Con khỉ', emoji: '🐵', tts: 'Âm khờ. khờ i khi hỏi khỉ. con khỉ.' },
  { key: 'dg-ng', sound: 'ng', read: 'ngờ', example: 'Con ngựa', emoji: '🐴', tts: 'Âm ngờ. ngờ ưa ngưa nặng ngựa. con ngựa.' },
  { key: 'dg-ngh', sound: 'ngh', read: 'ngờ ghép', example: 'Con nghé', emoji: '🐃', tts: 'Âm ngờ ghép. ngờ e nghe sắc nghé. con nghé.' },
  { key: 'dg-nh', sound: 'nh', read: 'nhờ', example: 'Ngôi nhà', emoji: '🏠', tts: 'Âm nhờ. nhờ a nha huyền nhà. ngôi nhà.' },
  { key: 'dg-ph', sound: 'ph', read: 'phờ', example: 'Bát phở', emoji: '🍜', tts: 'Âm phờ. phờ ơ phơ hỏi phở. bát phở.' },
  { key: 'dg-qu', sound: 'qu', read: 'quờ', example: 'Hộp quà', emoji: '🎁', tts: 'Âm quờ. quờ a qua huyền quà. hộp quà.' },
  { key: 'dg-th', sound: 'th', read: 'thờ', example: 'Con thỏ', emoji: '🐰', tts: 'Âm thờ. thờ o tho hỏi thỏ. con thỏ.' },
  { key: 'dg-tr', sound: 'tr', read: 'trờ', example: 'Mặt trăng', emoji: '🌙', tts: 'Âm trờ. trờ ăng trăng. mặt trăng.' },
];

// CẤP ĐỘ 3 (GDPT 2018): 10 Vần đơn giản có âm cuối & nguyên âm đôi
export const SIMPLE_RHYMES = [
  { key: 'rh-an', rhyme: 'an', word: 'bàn', spell: 'bờ an ban huyền bàn', emoji: '🪑', meaning: 'Cái bàn', tts: 'Vần an. bờ an ban huyền bàn. cái bàn.' },
  { key: 'rh-at', rhyme: 'at', word: 'bát', spell: 'bờ at bat sắc bát', emoji: '🥣', meaning: 'Cái bát', tts: 'Vần át. bờ át bát sắc bát. cái bát.' },
  { key: 'rh-am', rhyme: 'am', word: 'cam', spell: 'cờ am cam', emoji: '🍊', meaning: 'Quả cam', tts: 'Vần am. cờ am cam. quả cam.' },
  { key: 'rh-ao', rhyme: 'ao', word: 'sao', spell: 'sờ ao sao', emoji: '⭐', meaning: 'Ngôi sao', tts: 'Vần ao. sờ ao sao. ngôi sao.' },
  { key: 'rh-ai', rhyme: 'ai', word: 'mai', spell: 'mờ ai mai', emoji: '🌼', meaning: 'Hoa mai', tts: 'Vần ai. mờ ai mai. hoa mai.' },
  { key: 'rh-oi', rhyme: 'oi', word: 'voi', spell: 'vờ oi voi', emoji: '🐘', meaning: 'Con voi', tts: 'Vần oi. vờ oi voi. con voi.' },
  { key: 'rh-on', rhyme: 'on', word: 'nón', spell: 'nờ on non sắc nón', emoji: '👒', meaning: 'Chiếc nón', tts: 'Vần on. nờ on non sắc nón. chiếc nón.' },
  { key: 'rh-aan', rhyme: 'ân', word: 'cân', spell: 'cờ ân cân', emoji: '⚖️', meaning: 'Cái cân', tts: 'Vần ân. cờ ân cân. cái cân.' },
  { key: 'rh-ong', rhyme: 'ông', word: 'bông', spell: 'bờ ông bông', emoji: '🌸', meaning: 'Bông hoa', tts: 'Vần ông. bờ ông bông. bông hoa.' },
  { key: 'rh-uoi', rhyme: 'ươi', word: 'bưởi', spell: 'bờ ươi bươi hỏi bưởi', emoji: '🍈', meaning: 'Quả bưởi', tts: 'Vần ươi. bờ ươi bươi hỏi bưởi. quả bưởi.' },
];

// DẠNG BÀI TẬP 2: Tự ghép [Âm đầu] + [Vần] + [Dấu thanh]
export const BUILD_EXERCISES = [
  { emoji: '🐟', hint: 'Con cá', onset: 'c', rhyme: 'a', tone: 'sắc', result: 'cá', audioKey: 't-ca-sac', onsets: ['b', 'c', 'm'], rhymes: ['a', 'o', 'e'] },
  { emoji: '👵', hint: 'Bà ngoại', onset: 'b', rhyme: 'a', tone: 'huyền', result: 'bà', audioKey: 't-ba-huyen', onsets: ['b', 'c', 'l'], rhymes: ['a', 'e', 'i'] },
  { emoji: '👶', hint: 'Em bé', onset: 'b', rhyme: 'e', tone: 'sắc', result: 'bé', audioKey: 't-be-sac', onsets: ['b', 'm', 'c'], rhymes: ['a', 'e', 'o'] },
  { emoji: '💛', hint: 'Mẹ yêu', onset: 'm', rhyme: 'e', tone: 'nặng', result: 'mẹ', audioKey: 't-me-nang', onsets: ['b', 'm', 'l'], rhymes: ['a', 'e', 'o'] },
  { emoji: '🐄', hint: 'Con bò', onset: 'b', rhyme: 'o', tone: 'huyền', result: 'bò', audioKey: 't-bo-huyen', onsets: ['b', 'c', 'm'], rhymes: ['a', 'o', 'i'] },
  { emoji: '🍃', hint: 'Chiếc lá', onset: 'l', rhyme: 'a', tone: 'sắc', result: 'lá', audioKey: 't-la-sac', onsets: ['b', 'l', 'c'], rhymes: ['a', 'e', 'o'] },
  { emoji: '🕊️', hint: 'Con cò', onset: 'c', rhyme: 'o', tone: 'huyền', result: 'cò', audioKey: 't-co-huyen', onsets: ['b', 'c', 'l'], rhymes: ['a', 'o', 'e'] },
  { emoji: '🎃', hint: 'Quả bí', onset: 'b', rhyme: 'i', tone: 'sắc', result: 'bí', audioKey: 't-bi-sac', onsets: ['b', 'm', 'c'], rhymes: ['a', 'e', 'i'] },
];

// DẠNG BÀI TẬP 3: Điền chữ cái / vần còn thiếu
export const FILL_EXERCISES = [
  { emoji: '🐶', display: '_ _ ó', answer: 'ch', choices: ['ch', 'th', 'nh'], fullWord: 'con chó', audioKey: 'dg-ch' },
  { emoji: '🐰', display: '_ _ ỏ', answer: 'th', choices: ['ch', 'th', 'kh'], fullWord: 'con thỏ', audioKey: 'dg-th' },
  { emoji: '🏠', display: '_ _ à', answer: 'nh', choices: ['nh', 'ph', 'gh'], fullWord: 'ngôi nhà', audioKey: 'dg-nh' },
  { emoji: '🎁', display: '_ _ à', answer: 'qu', choices: ['qu', 'tr', 'ng'], fullWord: 'hộp quà', audioKey: 'dg-qu' },
  { emoji: '🍊', display: 'c _ _', answer: 'am', choices: ['am', 'an', 'oi'], fullWord: 'quả cam', audioKey: 'rh-am' },
  { emoji: '⭐', display: 's _ _', answer: 'ao', choices: ['ao', 'ai', 'on'], fullWord: 'ngôi sao', audioKey: 'rh-ao' },
  { emoji: '🐘', display: 'v _ _', answer: 'oi', choices: ['oi', 'at', 'ân'], fullWord: 'con voi', audioKey: 'rh-oi' },
  { emoji: '👒', display: 'n _ _ (sắc)', answer: 'on', choices: ['on', 'an', 'am'], fullWord: 'chiếc nón', audioKey: 'rh-on' },
];
