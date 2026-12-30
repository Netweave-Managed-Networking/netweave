# No hidden system accounts, owner set via instance configuration

Netweave has no hidden or built-in accounts. Everyone who can log in is a visible `User` that admins can manage.

The only protected account is the owner (`isOwner`): exactly one admin per instance who can be neither demoted nor removed in the application, so an instance is never without an admin.
The owner is set via the instance configuration (`OWNER_EMAIL`) and can only be changed there. If it isn't set, the first admin to verify their email becomes the owner, so an unconfigured instance gets one too.

Whoever has access to the infrastructure (database, configuration) can intervene there and needs no account in the application.

## Considered Options

- **Hidden or protected system admins:** they would need their own logic in the code and weaken the trust of an instance's admins in their control over it.
