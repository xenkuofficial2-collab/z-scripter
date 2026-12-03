                                  

root.Charset = {
    Flags = {},
    CharacterToSc3 = {},
};

for i = 0, 25 do
    root.Charset.CharacterToSc3[string.char(string.byte("A") + i)] = 0x800B + i;
    root.Charset.CharacterToSc3[string.char(string.byte("a") + i)] = 0x8025 + i;
end

for i = 0, (64 * 72) - 1 do root.Charset.Flags[i] = 0; end

                                                            
for _, first in ipairs({ 0x01, 0x80 }) do
    for i = first, first + 61 do
        root.Charset.Flags[i] = CharacterTypeFlags.Alphabet;
    end
end

local spaces = {[0]=0, 63};
for i = 0, #spaces do
    root.Charset.Flags[spaces[i]] = root.Charset.Flags[spaces[i]] | CharacterTypeFlags.Space;
end

                                                                                                         
                                                              
local wordEndingPuncts = {
    [0]=0x00BE, 0x00BF, 0x00C1,
    0x00C0, 0x00C2, 0x00C3, 0x00C4, 0x00C5,
    0x0042, 0x0046, 0x00C9,                                      
    0x00E4, 0x00CB, 0x00E5,
    0x00CD, 0x00CF, 0x00D1,
    0x00D3, 0x00D5, 0x00D7,
    0x00D9, 0x00DB, 0x00DD,
    0x01A5, 0x01A6, 0x00E6,
    0x0187, 0x00E8, 0x00E9,
    0x00EA, 0x00EB, 0x00EC,
    0x00ED, 0x00EE, 0x00EF,
    0x00F0, 0x00F2, 0x00F3,
    0x00F4, 0x00F5, 0x00F6,
    0x00F7, 0x00F8, 0x00F9,
    0x00FA, 0x0112, 0x0113
};
for i = 0, #wordEndingPuncts do
    root.Charset.Flags[wordEndingPuncts[i]] = root.Charset.Flags[wordEndingPuncts[i]] | CharacterTypeFlags.WordEndingPunct;
end

                                                     
local wordStartingPuncts = {
    [0]=63, 0, 0x00CA,
    0x00CC, 0x00CE, 0x00D0,
    0x00D2, 0x00D4, 0x00D6,
    0x00D8, 0x00DA, 0x00DC
};
for i = 0, #wordStartingPuncts do
    root.Charset.Flags[wordStartingPuncts[i]] = root.Charset.Flags[wordStartingPuncts[i]] | CharacterTypeFlags.WordStartingPunct;
end
