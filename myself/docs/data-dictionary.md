# Data dictionary

- `draw_key`: stable schedule identifier, e.g. a neutral internal key for one draw family and time.
- `draw_date`: local draw date.
- `draw_time`: scheduled local draw time.
- `timezone`: IANA timezone, default Asia/Kolkata.
- `draw_id`: official draw identifier.
- `prize_rank`: integer prize rank; 1 is first prize.
- `winning_number`: exact digit string; never cast to integer.
- `number_width`: 5 or 6.
- `source_url`: official source page or PDF.
- `source_published_at`: source publication timestamp where available.
- `captured_at`: when the system captured the source.
- `verification_status`: unverified, verified, or rejected.
- `source_hash`: SHA-256 of the raw source artifact where available.

All timestamps must be stored in UTC plus the original local timezone context. Draw date/time remain explicit to preserve the published schedule.
