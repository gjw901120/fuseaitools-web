#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Split the 2026-11-18 batch (20 articles) out of news_articles_insert.sql into a dated file."""
import pathlib

DOCS = pathlib.Path('/Users/guojingwei/project/FuseAI/fuseaitools-web/docs')
SQL = DOCS / 'news_articles_insert.sql'
NEW = DOCS / 'news_articles_insert_2026-11-18.sql'

MARK = '-- ============================================================\n-- 2026-11-18 batch'

sql = SQL.read_text(encoding='utf-8')
i = sql.find(MARK)
assert i != -1, '11-18 section marker not found'
section = sql[i:sql.find('COMMIT;')]
head = sql[:i]
assert section.count('INSERT INTO news') == 20, section.count('INSERT INTO news')
assert head.count('INSERT INTO news') == 49, head.count('INSERT INTO news')

# 1) rebuild the dated file for the 20 new articles
new_file = (
    '-- FuseAI News batch import: 20 English SEO/AEO/GEO articles (2026-11-18 batch)\n'
    '-- Covers the 2026-11-16 new models: PixVerse V6 / Vidu Q4 / Gemini Omni / OmniHuman /\n'
    '--   Kling 4.0 Flash / Seedream 5.5 / ElevenLabs utilities / Gemini chat tokens.\n'
    '-- Generated 2026-11-18. Requires the `news` table (id,title,category,path,description,keyword,content,...).\n'
    '-- category: 1=chat 2=image 3=audio 4=video. Idempotent: soft-deletes matching paths (is_del = 1) first.\n'
    'SET NAMES utf8mb4;\n'
    'START TRANSACTION;\n\n'
    + section.rstrip() + '\n\nCOMMIT;\n'
)
NEW.write_text(new_file, encoding='utf-8')

# 2) restore the original 49-article file (header comment back, section removed)
head = head.replace(
    '-- FuseAI News batch import: 69 English SEO/AEO/GEO articles (2026-11-12 batches + 2026-11-18 new-model batches)\n'
    '-- Generated 2026-11-12; 2026-11-18 addendum appended before COMMIT.',
    '-- FuseAI News batch import: 49 English SEO/AEO/GEO articles (batches A\u2013F + model guides)\n'
    '-- Generated 2026-11-12.', 1)
SQL.write_text(head.rstrip() + '\n\nCOMMIT;\n', encoding='utf-8')

print('new file:', NEW.name, len(new_file), 'bytes; old file restored:', SQL.read_text(encoding='utf-8').count('INSERT INTO news'), 'inserts')
