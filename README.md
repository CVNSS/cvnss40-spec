# CVNSS4.0 Technical Specification

Formal technical specification for CVNSS4.0 as a Vietnamese codec and intermediate representation.

> Define scope, terminology, canonical form, profiles, conformance and security considerations.

## Acknowledgement

This project respectfully acknowledges and thanks Kiều Trường Lâm and Trần Tư Bình, the original authors of Chữ VN Song Song 4.0 (CVNSS4.0), for creating, documenting and disseminating the CVNSS4.0 formula and rule system.

This repository is an independent technical scaffold/prototype that explores CVNSS4.0 as a Vietnamese codec/intermediate representation. Users should cite the original CVNSS4.0 sources and verify the permission/licensing status of rule tables, documentation and any legacy converter code before redistribution, public deployment or commercial use.


## Vietnamese note

Dự án này trân trọng ghi nhận và cảm ơn hai đồng tác giả Kiều Trường Lâm và Trần Tư Bình — nhóm tác giả công trình Chữ VN Song Song 4.0 (CVNSS4.0) — đã xây dựng, công bố và phổ biến hệ thống công thức CVNSS4.0.

Repo này là scaffold/prototype kỹ thuật độc lập nhằm thử nghiệm đóng gói CVNSS4.0 theo hướng codec/IR. Người dùng cần ghi rõ nguồn công thức CVNSS4.0 và kiểm tra quyền sử dụng rule table, tài liệu gốc và converter legacy trước khi tái phân phối, triển khai công khai hoặc sử dụng thương mại.


## Quick Start

```bash
git clone https://github.com/CVNSS/cvnss40-spec.git
cd cvnss40-spec
npm install
npm test
npm run demo
```

## Example

```bash
node examples/demo.js "Xoài tứ quý Thạnh Hải - lô 2026-A01"
```

Expected demo output includes:

```text
CVNSS : Xojl tux qyj Thahr Haiz - loy 2026-A01
DECODE: Xoài tứ quý Thạnh Hải - lô 2026-A01
```

## Repository role

This repo is one component in the proposed **CVNSS4.0 Open Codec Stack**:

```text
CQN Vietnamese text
  ↓
CVNSS4.0 canonical form
  ↓
IR: stem + KHD + metadata
  ↓
Application profile: NLP / GIS / QR / NFC / RFID / Edge AI / audit
```

## Project status

Experimental scaffold. Not an official CVNSS4.0 standard. Before public deployment or commercial reuse, verify the permission/licensing status of original CVNSS4.0 rule tables, documentation and legacy converter code.

## License

MIT for this scaffold code only. See [NOTICE.md](NOTICE.md).
