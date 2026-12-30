# Context map

## Contexts

- [Ordering](./src/ordering/CONTEXT.md): receives and tracks customer orders
- [Billing](./src/billing/CONTEXT.md): generates invoices and processes payments

## Relationships

- **Ordering → Billing**: Billing invoices an Order once it has shipped
- **Shared terms**: Customer is defined in Ordering; Billing links to it
