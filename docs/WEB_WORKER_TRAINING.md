# Training in a worker

Training runs on the main thread by default. Choose **Train in a CPU worker when available** after the worker initializes to move the next fit to a separate thread. Each run stays on one backend even if you hide the tab. Browsers may throttle either mode.

The worker rebuilds the architecture with the current weights and learning rate at the start of each fit. It sends epoch losses and returns updated weights before reporting completion. The optimizer starts fresh in a worker run. A JSON session does not preserve optimizer state. Avoid closing the tab during training.
