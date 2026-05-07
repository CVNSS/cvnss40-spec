# CVNSS4.0 Technical Specification Draft

## 1. Scope
Define CVNSS4.0 as a Vietnamese codec/intermediate representation (IR).

## 2. Terms
- CQN: Chữ Quốc Ngữ.
- CVN: Chữ Việt Nhanh stem layer.
- KHD: Ký Hiệu Dấu marker layer.
- Canonical form: a deterministic representation suitable for tests, hashing and interoperability.

## 3. Profiles
- `user`: flexible typing.
- `canonical`: deterministic data normalization.
- `nlp`: stem + KHD feature extraction.
- `id`: QR/NFC/RFID/GIS identifier payloads.
- `secure`: audit logs, hash and conformance.
