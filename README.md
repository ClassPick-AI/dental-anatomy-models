# ClassPick Dental Anatomy · 拾課牙體解剖

Three layered GLB models for exploring tooth morphology and root canal anatomy. The permanent and primary sets use **52 FDI tooth positions**. The separate **FDI 46** file provides a more detailed view of one of those teeth.

![ClassPick render of permanent teeth, primary teeth and the outer surface and pulp of FDI 46](preview.jpg)

*Each group is scaled independently. The transparent surface in the preview illustrates how to reveal the pulp.*

## Download / 下載模型

| Model | Contents | Meshes |
| --- | --- | ---: |
| [Permanent dentition · 恆牙 32 顆](permanent-32.glb?raw=true) | Both arches including third molars | 96 |
| [Primary dentition · 乳牙 20 顆](primary-20.glb?raw=true) | Both arches with intact roots | 60 |
| [FDI 46 · 右下第一大臼齒](FDI-46.glb?raw=true) | One example with five cusps, two roots and three main canals | 3 |

Use **Code → Download ZIP** for the complete set, including [source credits](SOURCES.md) and [integrity hashes](SHA256SUMS). All three files use binary glTF 2.0 with metre units and self-contained geometry.

## Try it in a 3D viewer / 如何使用

1. Import a GLB into Blender or a viewer with a scene tree. In a full arch, expand an FDI node such as **FDI 16** or **FDI 46**.
2. Hide **01** to see the dentin envelope. Hide **02** as well to isolate **03**, the pulp chamber and root canals. The models use nested solids. The outer object contains the whole tooth surface, including the root surface.
3. Compare the two mesial canals of model 46 with its single distal canal. Then inspect 16 for the second mesiobuccal canal. These are examples of individual configurations.

匯入支援場景樹的 3D 軟體後，在上下顎中找到 FDI 牙位。關閉第 01 層牙冠與牙根外表面可看牙本質，接著關閉第 02 層可單獨觀察第 03 層的髓室和根管。可先比較 46 和 47 的牙尖與溝紋，再從 16 找出第二近心頰根管。

## Scope / 教學界線

ClassPick built 26 representative tooth forms and mirrored them across the midline. Both arches have display spacing. The primary set shows intact roots. The meshes omit gingiva, supporting bone, physiological resorption, fine canal branches and a separate cementum layer. The dimensions and tissue offsets serve visualization.

**Educational illustrations only.** Dental faculty review is pending. Do not rely on these models for clinical measurements, diagnosis, occlusal assessment, treatment planning or fabrication.

本套為原創示意模型，沒有病人資料。兩套牙列分開展示，對側同名牙鏡射。牙間距與上下顎間距為方便辨識而設。每種牙型只呈現一組解剖形態，未模擬混合齒列、真實咬合或乳牙根吸收。尚待牙醫教師複核，僅供教學。

## Sources and credit / 參考與署名

[**參考來源與製作說明 · Sources and provenance**](SOURCES.md) maps each reference to its use. The University of Dundee School of Dentistry’s [Mandibular First Molar](https://sketchfab.com/3d-models/mandibular-first-molar-e1c919d6603846eca873154eeededdd6) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) was mirrored for visual comparison. [Aichi Gakuin University](https://a-kato.agu.ac.jp/English/bottom.html) provided an anatomical reference index. [OralXrays-9](https://openaccess.thecvf.com/content/CVPR2025/papers/Chen_OralXrays-9_Towards_Hospital-Scale_Panoramic_X-ray_Anomaly_Detection_via_Personalized_Multi-Object_CVPR_2025_paper.pdf) informed a related image-reading exercise. These files contain no third-party meshes, scans or radiographs.

© 2026 [ClassPick 拾課](https://classpick.ai) · [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) · [Full license](LICENSE)

You may share and adapt these models, including for commercial use. Credit ClassPick, link the license, retain the source link when available and indicate your changes. The linked third-party works retain their own terms.

分享、改作或商用時，請標示拾課、附授權連結、保留可取得的來源網址並說明修改內容。建議署名如下，若有改作請補充改動。

> ClassPick 拾課 · Dental Anatomy · https://classpick.ai · CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/
