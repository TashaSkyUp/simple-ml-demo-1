# Weight persistence

See [Sessions](SESSION_MANAGEMENT.md). The hook reads live model weights without disposing them. Loading waits for the rebuilt model before assigning weights and releasing temporary tensors. The browser regression lives in `tests/e2e/session.spec.ts`.
