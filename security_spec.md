# Security Specification & Payload-First TDD

## 1. Data Invariants
1. Every booking document ID must match `^[a-zA-Z0-9_-]+$` (4–40 chars) and equal `bookingId` inside the document.
2. Customers may create new bookings only with `status == 'pending'`, valid Indian 10-digit mobile (`^[6-9][0-9]{9}$`), `district in ['Vaishali', 'Chapra']`, `serviceId` from the 6 supported services, and `createdAt == request.time` / `updatedAt == request.time`.
3. PII (`customerName`, `mobile`, `address`) must never be readable (`get` or `list`) by unauthenticated visitors or non-admin users.
4. Only verified administrators (`email_verified == true` and bootstrapped admin email or `/admins/{uid}` record) can `get`, `list`, `update`, or `delete` bookings.
5. Admin updates are restricted strictly to `status` and `updatedAt` (`updatedAt == request.time`), while `bookingId` and `createdAt` remain immutable.
6. No client can write to `/admins/{adminUid}` to escalate privileges.

## 2. The "Dirty Dozen" Attack Payloads
1. Unauthenticated `list` on `/bookings` -> Expected: `PERMISSION_DENIED`.
2. Non-admin authenticated `get` on `/bookings/SS-VS-1001` -> Expected: `PERMISSION_DENIED`.
3. Unverified email spoofing admin email `get` on `/bookings` -> Expected: `PERMISSION_DENIED`.
4. Booking create with `status: 'confirmed'` (status shortcutting) -> Expected: `PERMISSION_DENIED`.
5. Booking create with extra shadow field `{ isPaid: true }` -> Expected: `PERMISSION_DENIED`.
6. Booking create with spoofed past `createdAt` timestamp -> Expected: `PERMISSION_DENIED`.
7. Booking create with invalid district `'Patna'` -> Expected: `PERMISSION_DENIED`.
8. Booking create with invalid mobile `'12345'` -> Expected: `PERMISSION_DENIED`.
9. Booking create with mismatched path ID vs `bookingId` field -> Expected: `PERMISSION_DENIED`.
10. Admin update attempting to mutate immutable `customerName` or `createdAt` -> Expected: `PERMISSION_DENIED`.
11. Non-admin authenticated user attempting to `create` `/admins/myUid` -> Expected: `PERMISSION_DENIED`.
12. Oversized `address` (> 300 chars) or oversized path `bookingId` (> 128 chars) -> Expected: `PERMISSION_DENIED`.
