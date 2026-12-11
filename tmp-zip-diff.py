import zipfile
old = r"C:\Users\Motya\Desktop\Учеба\WEB-технологии Рыбкин И. А\Курсач\Курсовая работа по WEB-технологиям МММ.bak-2026-12-11.docx"
new = r"C:\Users\Motya\Desktop\Учеба\WEB-технологии Рыбкин И. А\Курсач\Курсовая работа по WEB-технологиям МММ.docx"
zo = zipfile.ZipFile(old)
zn = zipfile.ZipFile(new)
so = {i.filename: i.file_size for i in zo.infolist()}
sn = {i.filename: i.file_size for i in zn.infolist()}
only_old = sorted(set(so) - set(sn))
only_new = sorted(set(sn) - set(so))
print("only old", len(only_old))
for n in only_old:
    print(" -", n, so[n])
print("only new", len(only_new))
for n in only_new:
    print(" +", n, sn[n])
changed = []
for n in sorted(set(so) & set(sn)):
    if so[n] != sn[n]:
        changed.append((n, so[n], sn[n]))
print("changed", len(changed))
for n, a, b in changed:
    if not n.startswith("word/media/"):
        print(f" {n}: {a} -> {b}")
media_changed = [c for c in changed if c[0].startswith("word/media/")]
print("media changed", len(media_changed))
