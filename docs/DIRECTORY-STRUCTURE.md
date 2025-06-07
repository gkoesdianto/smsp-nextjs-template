# SMS Perkasa B2B Platform - Production-Ready Directory Structure

This document outlines a comprehensive, DDD-based directory structure for the SMS Perkasa B2B steel products platform (product showcase and lead generation) that is production-ready and adheres to the 12-factor application methodology.

## Naming Conventions

- **Files**: Use kebab-case for all JavaScript files (e.g., `product-repository.js`)
- **Directories**: Use kebab-case for all directories (e.g., `value-objects/`)
- **Components**: Component directories use PascalCase only for the folder name (e.g., `ProductGrid/`)
- **Constants**: UPPER_SNAKE_CASE for exported constants
- **No TypeScript**: This is a JavaScript-only project

## Complete Directory Structure

```bash
smsp5-fe/
├── .github/                        # GitHub Actions and templates
│   ├── workflows/
│   │   ├── ci.yml                 # Continuous Integration
│   │   ├── cd-staging.yml         # Deploy to staging
│   │   ├── cd-production.yml      # Deploy to production
│   │   ├── security-scan.yml      # Security scanning
│   │   └── performance-test.yml   # Performance testing
│   ├── ISSUE_TEMPLATE/
│   ├── pull_request_template.md
│   └── CODEOWNERS
│
├── .docker/                        # Docker configurations (12-factor: Dev/prod parity)
│   ├── development/
│   │   ├── Dockerfile
│   │   └── docker-compose.yml
│   ├── staging/
│   │   ├── Dockerfile
│   │   └── docker-compose.yml
│   ├── production/
│   │   ├── Dockerfile
│   │   └── docker-compose.yml
│   └── nginx/
│       └── nginx.conf
│
├── .k8s/                          # Kubernetes configurations
│   ├── base/
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   └── configmap.yaml
│   ├── overlays/
│   │   ├── staging/
│   │   └── production/
│   └── helm/
│       └── smsp-frontend/
│
├── config/                        # Configuration (12-factor: Config)
│   ├── constants/
│   │   ├── api.js                # API endpoints
│   │   ├── features.js           # Feature flags
│   │   ├── business.js           # Business constants
│   │   └── indonesia.js          # Indonesian-specific constants
│   ├── environment/
│   │   ├── .env.example
│   │   ├── .env.development
│   │   ├── .env.staging
│   │   ├── .env.production
│   │   └── .env.test
│   ├── validation/
│   │   └── env-schema.js         # Environment validation
│   └── index.js
│
├── public/                        # Static assets (CDN-ready)
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── icons/                    # App icons
│   │   ├── socmed/
│   │   └── categories/
│   ├── images/
│   │   ├── about-us/
│   │   ├── career/
│   │   ├── homepage/
│   │   │   ├── carousel/
│   │   │   ├── lead-magnet/
│   │   │   ├── offer/
│   │   │   ├── partners/
│   │   │   ├── recom-product/
│   │   │   └── why-smsp/
│   │   ├── illustrations/
│   │   ├── logo-smsperkasa/
│   │   ├── meta/               # OG images
│   │   ├── pattern/
│   │   ├── perky/              # Mascot images
│   │   ├── product/
│   │   │   └── banner/
│   │   ├── sector/
│   │   ├── smsperkasa/
│   │   │   └── payment/
│   │   └── tim-smsperkasa/
│   ├── documents/
│   │   ├── terms/
│   │   └── certificates/
│   └── locales/                  # i18n static translations
│       ├── id/
│       │   ├── common.json
│       │   ├── commerce.json
│       │   ├── support.json
│       │   └── account.json
│       └── en/
│
├── src/
│   ├── domains/                   # Domain layer (DDD core)
│   │   ├── account/              # Account Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── Account.js
│   │   │   │   ├── IndividualAccount.js
│   │   │   │   ├── CompanyAccount.js
│   │   │   │   ├── User.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── AccountId.js
│   │   │   │   ├── AccountType.js
│   │   │   │   ├── KTPNumber.js
│   │   │   │   ├── NPWPNumber.js
│   │   │   │   ├── CreditLimit.js
│   │   │   │   ├── Email.js
│   │   │   │   └── index.js
│   │   │   ├── aggregates/
│   │   │   │   ├── CompanyAggregate.js
│   │   │   │   └── index.js
│   │   │   ├── repositories/
│   │   │   │   ├── IAccountRepository.js
│   │   │   │   ├── IUserRepository.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── AccountUpgradeService.js
│   │   │   │   ├── CreditAssessmentService.js
│   │   │   │   ├── UserRoleService.js
│   │   │   │   ├── AuthenticationService.js
│   │   │   │   └── index.js
│   │   │   ├── events/
│   │   │   │   ├── AccountCreated.js
│   │   │   │   ├── AccountUpgraded.js
│   │   │   │   ├── UserInvited.js
│   │   │   │   ├── CreditLimitChanged.js
│   │   │   │   └── index.js
│   │   │   ├── exceptions/
│   │   │   │   ├── AccountNotFound.js
│   │   │   │   ├── InvalidKTP.js
│   │   │   │   └── index.js
│   │   │   └── index.js
│   │   │
│   │   ├── commerce/             # Commerce Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── Product.js
│   │   │   │   ├── Order.js
│   │   │   │   ├── OrderItem.js
│   │   │   │   ├── Cart.js
│   │   │   │   ├── Quote.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── ProductId.js
│   │   │   │   ├── SKU.js
│   │   │   │   ├── Price.js
│   │   │   │   ├── Money.js
│   │   │   │   ├── BulkPricingTier.js
│   │   │   │   ├── ProductSpecification.js
│   │   │   │   ├── SteelGrade.js
│   │   │   │   ├── Dimensions.js
│   │   │   │   ├── OrderStatus.js
│   │   │   │   └── index.js
│   │   │   ├── aggregates/
│   │   │   │   ├── OrderAggregate.js
│   │   │   │   ├── QuoteAggregate.js
│   │   │   │   └── index.js
│   │   │   ├── repositories/
│   │   │   │   ├── IProductRepository.js
│   │   │   │   ├── IOrderRepository.js
│   │   │   │   ├── IQuoteRepository.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── PricingService.js
│   │   │   │   ├── InventoryService.js
│   │   │   │   ├── QuoteService.js
│   │   │   │   ├── CartService.js
│   │   │   │   └── index.js
│   │   │   ├── events/
│   │   │   │   ├── OrderPlaced.js
│   │   │   │   ├── QuoteRequested.js
│   │   │   │   ├── QuoteAccepted.js
│   │   │   │   ├── PaymentReceived.js
│   │   │   │   └── index.js
│   │   │   └── exceptions/
│   │   │       ├── InsufficientInventory.js
│   │   │       ├── InvalidPrice.js
│   │   │       └── index.js
│   │   │
│   │   ├── approval/             # Approval Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── ApprovalRule.js
│   │   │   │   ├── ApprovalRequest.js
│   │   │   │   ├── Department.js
│   │   │   │   ├── Approver.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── ApprovalThreshold.js
│   │   │   │   ├── ApprovalStatus.js
│   │   │   │   ├── Budget.js
│   │   │   │   ├── DepartmentCode.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── ApprovalWorkflowService.js
│   │   │   │   ├── BudgetValidationService.js
│   │   │   │   ├── DelegationService.js
│   │   │   │   └── index.js
│   │   │   ├── events/
│   │   │   │   ├── ApprovalRequested.js
│   │   │   │   ├── ApprovalGranted.js
│   │   │   │   ├── ApprovalRejected.js
│   │   │   │   ├── BudgetExceeded.js
│   │   │   │   └── index.js
│   │   │   └── exceptions/
│   │   │       ├── ApprovalNotFound.js
│   │   │       ├── BudgetExceeded.js
│   │   │       └── index.js
│   │   │
│   │   ├── compliance/           # Compliance Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── Certificate.js
│   │   │   │   ├── TaxInvoice.js
│   │   │   │   ├── ComplianceDocument.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── SNICertificate.js
│   │   │   │   ├── EFakturNumber.js
│   │   │   │   ├── TaxRate.js
│   │   │   │   ├── CertificateNumber.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── TaxCalculationService.js
│   │   │   │   ├── CertificateValidationService.js
│   │   │   │   ├── EFakturService.js
│   │   │   │   ├── ComplianceReportService.js
│   │   │   │   └── index.js
│   │   │   ├── events/
│   │   │   │   ├── CertificateExpiring.js
│   │   │   │   ├── TaxInvoiceGenerated.js
│   │   │   │   ├── ComplianceCheckFailed.js
│   │   │   │   └── index.js
│   │   │   └── exceptions/
│   │   │       ├── InvalidCertificate.js
│   │   │       ├── TaxCalculationError.js
│   │   │       └── index.js
│   │   │
│   │   ├── logistics/            # Logistics Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── Shipment.js
│   │   │   │   ├── Warehouse.js
│   │   │   │   ├── DeliveryRoute.js
│   │   │   │   ├── Carrier.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── ShippingAddress.js
│   │   │   │   ├── TrackingNumber.js
│   │   │   │   ├── ShippingCost.js
│   │   │   │   ├── Island.js
│   │   │   │   ├── PostalCode.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── ShippingCalculatorService.js
│   │   │   │   ├── WarehouseAllocationService.js
│   │   │   │   ├── InterIslandRoutingService.js
│   │   │   │   ├── CarrierIntegrationService.js
│   │   │   │   └── index.js
│   │   │   ├── events/
│   │   │   │   ├── ShipmentCreated.js
│   │   │   │   ├── ShipmentDispatched.js
│   │   │   │   ├── DeliveryCompleted.js
│   │   │   │   └── index.js
│   │   │   └── exceptions/
│   │   │       ├── InvalidAddress.js
│   │   │       ├── NoCarrierAvailable.js
│   │   │       └── index.js
│   │   │
│   │   ├── support/              # Support/Chat Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── Conversation.js
│   │   │   │   ├── Message.js
│   │   │   │   ├── SupportAgent.js
│   │   │   │   ├── SupportTicket.js
│   │   │   │   ├── ChatSession.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── ConversationId.js
│   │   │   │   ├── MessageType.js
│   │   │   │   ├── ChatStatus.js
│   │   │   │   ├── Priority.js
│   │   │   │   ├── Department.js
│   │   │   │   ├── SatisfactionRating.js
│   │   │   │   └── index.js
│   │   │   ├── aggregates/
│   │   │   │   ├── ConversationAggregate.js
│   │   │   │   ├── TicketAggregate.js
│   │   │   │   └── index.js
│   │   │   ├── repositories/
│   │   │   │   ├── IConversationRepository.js
│   │   │   │   ├── IMessageRepository.js
│   │   │   │   ├── ITicketRepository.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── ChatService.js
│   │   │   │   ├── TicketRoutingService.js
│   │   │   │   ├── AgentAssignmentService.js
│   │   │   │   ├── ChatbotService.js
│   │   │   │   ├── NotificationService.js
│   │   │   │   └── index.js
│   │   │   ├── events/
│   │   │   │   ├── ConversationStarted.js
│   │   │   │   ├── MessageSent.js
│   │   │   │   ├── AgentAssigned.js
│   │   │   │   ├── ConversationClosed.js
│   │   │   │   ├── TicketEscalated.js
│   │   │   │   └── index.js
│   │   │   └── exceptions/
│   │   │       ├── ConversationNotFound.js
│   │   │       ├── AgentUnavailable.js
│   │   │       └── index.js
│   │   │
│   │   ├── content/              # Content Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── BlogPost.js
│   │   │   │   ├── BlogCategory.js
│   │   │   │   ├── Career.js
│   │   │   │   ├── CompanyInfo.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── PostSlug.js
│   │   │   │   ├── PublishDate.js
│   │   │   │   ├── Author.js
│   │   │   │   └── index.js
│   │   │   ├── repositories/
│   │   │   │   ├── IBlogRepository.js
│   │   │   │   ├── ICareerRepository.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── ContentManagementService.js
│   │   │   │   ├── SEOService.js
│   │   │   │   └── index.js
│   │   │   └── exceptions/
│   │   │       ├── ContentNotFound.js
│   │   │       └── index.js
│   │   │
│   │   ├── marketing/            # Marketing Bounded Context
│   │   │   ├── entities/
│   │   │   │   ├── Campaign.js
│   │   │   │   ├── LandingPage.js
│   │   │   │   ├── Microsite.js
│   │   │   │   ├── Lead.js
│   │   │   │   └── index.js
│   │   │   ├── value-objects/
│   │   │   │   ├── UTMParameters.js
│   │   │   │   ├── ConversionRate.js
│   │   │   │   ├── CampaignId.js
│   │   │   │   └── index.js
│   │   │   ├── repositories/
│   │   │   │   ├── ICampaignRepository.js
│   │   │   │   ├── ILeadRepository.js
│   │   │   │   └── index.js
│   │   │   ├── services/
│   │   │   │   ├── LeadCaptureService.js
│   │   │   │   ├── CampaignTrackingService.js
│   │   │   │   ├── ABTestingService.js
│   │   │   │   └── index.js
│   │   │   └── exceptions/
│   │   │       ├── InvalidCampaign.js
│   │   │       └── index.js
│   │   │
│   │   └── shared/               # Shared Kernel
│   │       ├── types/
│   │       │   ├── Result.js
│   │       │   ├── Entity.js
│   │       │   ├── ValueObject.js
│   │       │   ├── AggregateRoot.js
│   │       │   └── DomainEvent.js
│   │       ├── specifications/
│   │       │   └── Specification.js
│   │       └── utils/
│   │           ├── Guard.js
│   │           └── Validator.js
│   │
│   ├── application/              # Application layer (Use Cases)
│   │   ├── account/
│   │   │   ├── commands/
│   │   │   │   ├── CreateIndividualAccount.js
│   │   │   │   ├── CreateCompanyAccount.js
│   │   │   │   ├── UpgradeAccount.js
│   │   │   │   ├── InviteUser.js
│   │   │   │   ├── AssignRole.js
│   │   │   │   ├── UpdateCreditLimit.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── GetAccountDetails.js
│   │   │   │   ├── GetCompanyUsers.js
│   │   │   │   ├── CheckUpgradeEligibility.js
│   │   │   │   ├── GetCreditStatus.js
│   │   │   │   └── index.js
│   │   │   ├── handlers/
│   │   │   │   ├── AccountCommandHandler.js
│   │   │   │   ├── AccountQueryHandler.js
│   │   │   │   └── index.js
│   │   │   └── dto/
│   │   │       ├── AccountDTO.js
│   │   │       ├── UserDTO.js
│   │   │       └── index.js
│   │   │
│   │   ├── commerce/
│   │   │   ├── commands/
│   │   │   │   ├── AddToCart.js
│   │   │   │   ├── UpdateCartItem.js
│   │   │   │   ├── PlaceOrder.js
│   │   │   │   ├── RequestQuote.js
│   │   │   │   ├── AcceptQuote.js
│   │   │   │   ├── ProcessPayment.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── GetProducts.js
│   │   │   │   ├── GetProductDetails.js
│   │   │   │   ├── GetPricing.js
│   │   │   │   ├── GetCart.js
│   │   │   │   ├── GetOrderHistory.js
│   │   │   │   ├── GetQuotes.js
│   │   │   │   └── index.js
│   │   │   ├── handlers/
│   │   │   │   ├── CommerceCommandHandler.js
│   │   │   │   ├── CommerceQueryHandler.js
│   │   │   │   └── index.js
│   │   │   └── dto/
│   │   │       ├── ProductDTO.js
│   │   │       ├── OrderDTO.js
│   │   │       ├── QuoteDTO.js
│   │   │       └── index.js
│   │   │
│   │   ├── approval/
│   │   │   ├── commands/
│   │   │   │   ├── CreateApprovalRule.js
│   │   │   │   ├── SubmitForApproval.js
│   │   │   │   ├── ApproveRequest.js
│   │   │   │   ├── RejectRequest.js
│   │   │   │   ├── SetDepartmentBudget.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── GetApprovalQueue.js
│   │   │   │   ├── GetApprovalRules.js
│   │   │   │   ├── GetBudgetStatus.js
│   │   │   │   └── index.js
│   │   │   └── handlers/
│   │   │       ├── ApprovalCommandHandler.js
│   │   │       ├── ApprovalQueryHandler.js
│   │   │       └── index.js
│   │   │
│   │   ├── support/              # Support/Chat Application Layer
│   │   │   ├── commands/
│   │   │   │   ├── StartConversation.js
│   │   │   │   ├── SendMessage.js
│   │   │   │   ├── AssignAgent.js
│   │   │   │   ├── CloseConversation.js
│   │   │   │   ├── CreateTicket.js
│   │   │   │   ├── EscalateTicket.js
│   │   │   │   ├── RateConversation.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── GetConversations.js
│   │   │   │   ├── GetMessages.js
│   │   │   │   ├── GetActiveChats.js
│   │   │   │   ├── GetAgentStatus.js
│   │   │   │   ├── GetTicketHistory.js
│   │   │   │   └── index.js
│   │   │   ├── handlers/
│   │   │   │   ├── SupportCommandHandler.js
│   │   │   │   ├── SupportQueryHandler.js
│   │   │   │   └── index.js
│   │   │   └── dto/
│   │   │       ├── ConversationDTO.js
│   │   │       ├── MessageDTO.js
│   │   │       ├── TicketDTO.js
│   │   │       └── index.js
│   │   │
│   │   ├── compliance/
│   │   │   ├── commands/
│   │   │   │   ├── GenerateTaxInvoice.js
│   │   │   │   ├── ValidateCertificate.js
│   │   │   │   ├── RequestEFaktur.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── GetTaxCalculation.js
│   │   │   │   ├── GetCertificates.js
│   │   │   │   ├── GetComplianceStatus.js
│   │   │   │   └── index.js
│   │   │   ├── handlers/
│   │   │   │   ├── ComplianceCommandHandler.js
│   │   │   │   ├── ComplianceQueryHandler.js
│   │   │   │   └── index.js
│   │   │   └── dto/
│   │   │       ├── TaxInvoiceDTO.js
│   │   │       ├── CertificateDTO.js
│   │   │       └── index.js
│   │   │
│   │   ├── logistics/
│   │   │   ├── commands/
│   │   │   │   ├── CreateShipment.js
│   │   │   │   ├── UpdateDeliveryStatus.js
│   │   │   │   ├── AllocateWarehouse.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── CalculateShipping.js
│   │   │   │   ├── GetShipmentTracking.js
│   │   │   │   ├── GetAvailableCarriers.js
│   │   │   │   └── index.js
│   │   │   ├── handlers/
│   │   │   │   ├── LogisticsCommandHandler.js
│   │   │   │   ├── LogisticsQueryHandler.js
│   │   │   │   └── index.js
│   │   │   └── dto/
│   │   │       ├── ShipmentDTO.js
│   │   │       ├── DeliveryDTO.js
│   │   │       └── index.js
│   │   │
│   │   ├── content/
│   │   │   ├── commands/
│   │   │   │   ├── PublishBlogPost.js
│   │   │   │   ├── CreateCareerPosting.js
│   │   │   │   ├── UpdateCompanyInfo.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── GetBlogPosts.js
│   │   │   │   ├── GetCareerListings.js
│   │   │   │   ├── GetCompanyInfo.js
│   │   │   │   └── index.js
│   │   │   ├── handlers/
│   │   │   │   ├── ContentCommandHandler.js
│   │   │   │   ├── ContentQueryHandler.js
│   │   │   │   └── index.js
│   │   │   └── dto/
│   │   │       ├── BlogPostDTO.js
│   │   │       ├── CareerDTO.js
│   │   │       └── index.js
│   │   │
│   │   ├── marketing/
│   │   │   ├── commands/
│   │   │   │   ├── CaptureLead.js
│   │   │   │   ├── TrackConversion.js
│   │   │   │   ├── CreateCampaign.js
│   │   │   │   └── index.js
│   │   │   ├── queries/
│   │   │   │   ├── GetCampaignMetrics.js
│   │   │   │   ├── GetLeadsList.js
│   │   │   │   ├── GetConversionRate.js
│   │   │   │   └── index.js
│   │   │   ├── handlers/
│   │   │   │   ├── MarketingCommandHandler.js
│   │   │   │   ├── MarketingQueryHandler.js
│   │   │   │   └── index.js
│   │   │   └── dto/
│   │   │       ├── LeadDTO.js
│   │   │       ├── CampaignDTO.js
│   │   │       └── index.js
│   │   │
│   │   ├── workflows/            # Cross-domain workflows
│   │   │   ├── AccountUpgradeWorkflow.js
│   │   │   ├── OrderApprovalWorkflow.js
│   │   │   ├── QuoteToOrderWorkflow.js
│   │   │   ├── CreditApplicationWorkflow.js
│   │   │   ├── SupportTicketWorkflow.js
│   │   │   ├── ChatToTicketWorkflow.js
│   │   │   └── index.js
│   │   │
│   │   └── interfaces/          # Port interfaces
│   │       ├── IEventBus.js
│   │       ├── IMessageQueue.js
│   │       ├── ICache.js
│   │       ├── IEmailService.js
│   │       ├── ISMSService.js
│   │       └── index.js
│   │
│   ├── infrastructure/           # Infrastructure layer
│   │   ├── repositories/         # Repository implementations
│   │   │   ├── account/
│   │   │   │   ├── GraphQLAccountRepository.js
│   │   │   │   ├── GraphQLUserRepository.js
│   │   │   │   └── index.js
│   │   │   ├── commerce/
│   │   │   │   ├── GraphQLProductRepository.js
│   │   │   │   ├── GraphQLOrderRepository.js
│   │   │   │   ├── GraphQLQuoteRepository.js
│   │   │   │   └── index.js
│   │   │   ├── approval/
│   │   │   │   ├── GraphQLApprovalRepository.js
│   │   │   │   └── index.js
│   │   │   ├── compliance/
│   │   │   │   ├── GraphQLComplianceRepository.js
│   │   │   │   ├── GraphQLTaxRepository.js
│   │   │   │   └── index.js
│   │   │   ├── logistics/
│   │   │   │   ├── GraphQLShipmentRepository.js
│   │   │   │   ├── GraphQLWarehouseRepository.js
│   │   │   │   └── index.js
│   │   │   ├── support/
│   │   │   │   ├── GraphQLConversationRepository.js
│   │   │   │   ├── GraphQLMessageRepository.js
│   │   │   │   ├── GraphQLTicketRepository.js
│   │   │   │   └── index.js
│   │   │   ├── content/
│   │   │   │   ├── WordPressBlogRepository.js
│   │   │   │   ├── GraphQLCareerRepository.js
│   │   │   │   └── index.js
│   │   │   ├── marketing/
│   │   │   │   ├── GraphQLCampaignRepository.js
│   │   │   │   ├── GraphQLLeadRepository.js
│   │   │   │   └── index.js
│   │   │   └── cache/
│   │   │       ├── RedisCache.js
│   │   │       └── InMemoryCache.js
│   │   │
│   │   ├── integrations/        # External service integrations
│   │   │   ├── payment/
│   │   │   │   ├── gateways/
│   │   │   │   │   ├── BCAGateway.js
│   │   │   │   │   ├── MandiriGateway.js
│   │   │   │   │   ├── BNIGateway.js
│   │   │   │   │   └── index.js
│   │   │   │   ├── ewallet/
│   │   │   │   │   ├── GoPayIntegration.js
│   │   │   │   │   ├── OVOIntegration.js
│   │   │   │   │   ├── DANAIntegration.js
│   │   │   │   │   └── index.js
│   │   │   │   └── PaymentFactory.js
│   │   │   │
│   │   │   ├── shipping/
│   │   │   │   ├── carriers/
│   │   │   │   │   ├── JNEIntegration.js
│   │   │   │   │   ├── TIKIIntegration.js
│   │   │   │   │   ├── AnterajaIntegration.js
│   │   │   │   │   └── index.js
│   │   │   │   └── ShippingFactory.js
│   │   │   │
│   │   │   ├── tax/
│   │   │   │   ├── DJPEFakturAPI.js
│   │   │   │   ├── TaxCalculator.js
│   │   │   │   └── index.js
│   │   │   │
│   │   │   ├── credit/
│   │   │   │   ├── PefindoAPI.js
│   │   │   │   ├── CreditScoring.js
│   │   │   │   └── index.js
│   │   │   │
│   │   │   ├── communication/
│   │   │   │   ├── WhatsAppBusinessAPI.js
│   │   │   │   ├── EmailService.js
│   │   │   │   ├── SMSService.js
│   │   │   │   └── index.js
│   │   │   │
│   │   │   └── support/
│   │   │       ├── chat/
│   │   │       │   ├── ChatwootIntegration.js
│   │   │       │   ├── WebSocketService.js
│   │   │       │   ├── ChatbotEngine.js
│   │   │       │   └── index.js
│   │   │       ├── ticket/
│   │   │       │   ├── TicketingSystem.js
│   │   │       │   ├── ZendeskIntegration.js
│   │   │       │   └── index.js
│   │   │       └── analytics/
│   │   │           ├── ChatAnalytics.js
│   │   │           └── SatisfactionMetrics.js
│   │   │
│   │   ├── graphql/             # GraphQL infrastructure
│   │   │   ├── client/
│   │   │   │   ├── apollo-client.js
│   │   │   │   ├── apollo-cache.js
│   │   │   │   └── apollo-link.js
│   │   │   ├── queries/
│   │   │   │   ├── product-queries.js
│   │   │   │   ├── order-queries.js
│   │   │   │   ├── account-queries.js
│   │   │   │   └── index.js
│   │   │   ├── mutations/
│   │   │   │   ├── cart-mutations.js
│   │   │   │   ├── order-mutations.js
│   │   │   │   ├── account-mutations.js
│   │   │   │   └── index.js
│   │   │   ├── fragments/
│   │   │   │   ├── product-fragments.js
│   │   │   │   ├── user-fragments.js
│   │   │   │   └── index.js
│   │   │   └── schema/
│   │   │       └── type-definitions.js
│   │   │
│   │   ├── persistence/         # Database layer
│   │   │   ├── mappers/
│   │   │   │   ├── AccountMapper.js
│   │   │   │   ├── OrderMapper.js
│   │   │   │   ├── ProductMapper.js
│   │   │   │   └── index.js
│   │   │   ├── migrations/
│   │   │   │   └── index.js
│   │   │   └── seeds/
│   │   │       └── index.js
│   │   │
│   │   ├── messaging/           # Event/Message infrastructure
│   │   │   ├── EventBus.js
│   │   │   ├── MessageQueue.js
│   │   │   └── EventStore.js
│   │   │
│   │   └── monitoring/          # Observability
│   │       ├── Logger.js
│   │       ├── MetricsCollector.js
│   │       ├── Tracer.js
│   │       └── HealthCheck.js
│   │
│   ├── presentation/            # Presentation layer (UI)
│   │   ├── app/                # Next.js App Router
│   │   │   ├── (public)/       # Public pages (no auth required)
│   │   │   │   ├── layout.js
│   │   │   │   ├── page.js     # Homepage
│   │   │   │   ├── (commerce)/
│   │   │   │   │   ├── produk/
│   │   │   │   │   │   ├── page.js
│   │   │   │   │   │   └── [slug]/
│   │   │   │   │   │       ├── page.js
│   │   │   │   │   │       └── page.server.js
│   │   │   │   │   ├── [slug]/
│   │   │   │   │   │   └── sku/
│   │   │   │   │   │       └── [skuNumber]/
│   │   │   │   │   │           ├── page.js
│   │   │   │   │   │           └── page.server.js
│   │   │   │   │   ├── kategori/
│   │   │   │   │   │   └── page.js
│   │   │   │   │   ├── search/
│   │   │   │   │   │   └── page.js
│   │   │   │   │   └── find/
│   │   │   │   │       └── [slug]/
│   │   │   │   │           └── page.js
│   │   │   │   ├── (content)/
│   │   │   │   │   ├── blog/
│   │   │   │   │   │   ├── page.js
│   │   │   │   │   │   ├── [slug]/
│   │   │   │   │   │   │   └── page.js
│   │   │   │   │   │   └── kategori/
│   │   │   │   │   │       ├── page.js
│   │   │   │   │   │       └── [slug]/
│   │   │   │   │   │           └── page.js
│   │   │   │   │   ├── karir/
│   │   │   │   │   │   ├── page.js
│   │   │   │   │   │   └── [slug]/
│   │   │   │   │   │       └── page.js
│   │   │   │   │   └── tentang-kami/
│   │   │   │   │       └── page.js
│   │   │   │   ├── (marketing)/
│   │   │   │   │   ├── a/                    # Ad landing pages
│   │   │   │   │   │   └── [slug]/
│   │   │   │   │   │       └── page.js
│   │   │   │   │   ├── ms/                   # Microsites
│   │   │   │   │   │   ├── page.js
│   │   │   │   │   │   └── [slug]/
│   │   │   │   │   │       └── page.js
│   │   │   │   │   └── terima-kasih/         # Thank you page
│   │   │   │   │       └── page.js
│   │   │   │   ├── (support)/
│   │   │   │   │   ├── kontak-kami/
│   │   │   │   │   │   └── page.js
│   │   │   │   │   ├── cara-pemesanan/
│   │   │   │   │   │   └── page.js
│   │   │   │   │   ├── faq/
│   │   │   │   │   │   └── page.js
│   │   │   │   │   └── chat/
│   │   │   │   │       └── page.js
│   │   │   │   └── (compliance)/
│   │   │   │       ├── layout.js
│   │   │   │       ├── kebijakan-privasi/
│   │   │   │       │   └── page.js
│   │   │   │       └── syarat-dan-ketentuan/
│   │   │   │           └── page.js
│   │   │   │
│   │   │   ├── (account)/      # Account domain pages (auth required)
│   │   │   │   ├── layout.js   # Auth check middleware
│   │   │   │   ├── login/
│   │   │   │   │   └── page.js
│   │   │   │   ├── register/
│   │   │   │   │   ├── page.js
│   │   │   │   │   ├── individual/
│   │   │   │   │   │   └── page.js
│   │   │   │   │   └── company/
│   │   │   │   │       └── page.js
│   │   │   │   ├── upgrade/
│   │   │   │   │   └── page.js
│   │   │   │   ├── dashboard/
│   │   │   │   │   ├── layout.js
│   │   │   │   │   ├── page.js
│   │   │   │   │   ├── individual/
│   │   │   │   │   │   └── page.js
│   │   │   │   │   └── company/
│   │   │   │   │       ├── page.js
│   │   │   │   │       ├── users/
│   │   │   │   │       │   └── page.js
│   │   │   │   │       ├── departments/
│   │   │   │   │       │   └── page.js
│   │   │   │   │       └── credit/
│   │   │   │   │           └── page.js
│   │   │   │   └── profile/
│   │   │   │       └── page.js
│   │   │   │
│   │   │   ├── (commerce-auth)/ # Commerce pages requiring auth
│   │   │   │   ├── layout.js    # Auth check
│   │   │   │   ├── cart/
│   │   │   │   │   └── page.js
│   │   │   │   ├── checkout/
│   │   │   │   │   └── page.js
│   │   │   │   ├── rfq/         # Request for quote
│   │   │   │   │   └── page.js
│   │   │   │   ├── orders/
│   │   │   │   │   ├── page.js
│   │   │   │   │   └── [orderId]/
│   │   │   │   │       └── page.js
│   │   │   │   └── quotes/
│   │   │   │       ├── page.js
│   │   │   │       └── [quoteId]/
│   │   │   │           └── page.js
│   │   │   │
│   │   │   ├── (approval)/      # Approval domain pages
│   │   │   │   ├── layout.js    # Permission check
│   │   │   │   ├── approvals/
│   │   │   │   │   ├── page.js
│   │   │   │   │   └── [approvalId]/
│   │   │   │   │       └── page.js
│   │   │   │   └── budgets/
│   │   │   │       └── page.js
│   │   │   │
│   │   │   ├── (support-auth)/  # Support pages requiring auth
│   │   │   │   ├── layout.js
│   │   │   │   └── tickets/
│   │   │   │       ├── page.js
│   │   │   │       ├── create/
│   │   │   │       │   └── page.js
│   │   │   │       └── [ticketId]/
│   │   │   │           └── page.js
│   │   │   │
│   │   │   ├── api/            # API Routes (organized by domain)
│   │   │   │   ├── health/
│   │   │   │   │   └── route.js
│   │   │   │   ├── graphql/
│   │   │   │   │   └── route.js
│   │   │   │   ├── account/
│   │   │   │   │   ├── auth/
│   │   │   │   │   │   ├── [...nextauth]/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   └── validate/
│   │   │   │   │   │       └── route.js
│   │   │   │   │   ├── users/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   └── credit/
│   │   │   │   │       └── route.js
│   │   │   │   ├── commerce/
│   │   │   │   │   ├── products/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   ├── search/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   ├── cart/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   ├── orders/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   └── quotes/
│   │   │   │   │       └── route.js
│   │   │   │   ├── content/
│   │   │   │   │   ├── blog/
│   │   │   │   │   │   ├── posts/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   └── categories/
│   │   │   │   │   │       └── route.js
│   │   │   │   │   └── career/
│   │   │   │   │       ├── jobs/
│   │   │   │   │       │   └── route.js
│   │   │   │   │       └── applications/
│   │   │   │   │           └── route.js
│   │   │   │   ├── marketing/
│   │   │   │   │   ├── leads/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   ├── analytics/
│   │   │   │   │   │   ├── landing/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   └── conversion/
│   │   │   │   │   │       └── route.js
│   │   │   │   │   └── contact/
│   │   │   │   │       └── route.js
│   │   │   │   ├── support/
│   │   │   │   │   ├── chatwoot/
│   │   │   │   │   │   ├── createContact/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   ├── getConversation/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   ├── getConversationMessages/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   ├── getMessages/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   ├── messages/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   ├── sendMessage/
│   │   │   │   │   │   │   └── route.js
│   │   │   │   │   │   └── setupConversation/
│   │   │   │   │   │       └── route.js
│   │   │   │   │   └── tickets/
│   │   │   │   │       ├── create/
│   │   │   │   │       │   └── route.js
│   │   │   │   │       └── update/
│   │   │   │   │           └── route.js
│   │   │   │   ├── approval/
│   │   │   │   │   ├── requests/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   └── budgets/
│   │   │   │   │       └── route.js
│   │   │   │   ├── compliance/
│   │   │   │   │   ├── tax/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   └── certificates/
│   │   │   │   │       └── route.js
│   │   │   │   ├── logistics/
│   │   │   │   │   ├── shipping/
│   │   │   │   │   │   └── route.js
│   │   │   │   │   └── tracking/
│   │   │   │   │       └── route.js
│   │   │   │   └── webhooks/
│   │   │   │       ├── payment/
│   │   │   │       │   └── route.js
│   │   │   │       ├── shipping/
│   │   │   │       │   └── route.js
│   │   │   │       ├── tax/
│   │   │   │       │   └── route.js
│   │   │   │       └── chat/
│   │   │   │           └── route.js
│   │   │   │
│   │   │   ├── layout.js        # Root layout
│   │   │   ├── error.js         # Global error boundary
│   │   │   ├── loading.js       # Global loading state
│   │   │   ├── not-found.js     # 404 page
│   │   │   └── global-error.js  # Global error handler
│   │   │
│   │   ├── components/          # React Components (domain-aligned)
│   │   │   ├── features/        # Feature components by domain
│   │   │   │   ├── account/
│   │   │   │   │   ├── auth/
│   │   │   │   │   │   ├── LoginForm/
│   │   │   │   │   │   ├── RegisterForm/
│   │   │   │   │   │   ├── AccountTypeSelector/
│   │   │   │   │   │   └── UpgradePrompt/
│   │   │   │   │   ├── profile/
│   │   │   │   │   │   ├── ProfileManager/
│   │   │   │   │   │   ├── UserList/
│   │   │   │   │   │   ├── RoleManager/
│   │   │   │   │   │   └── CreditStatus/
│   │   │   │   │   └── dashboard/
│   │   │   │   │       ├── DashboardLayout/
│   │   │   │   │       ├── CompanyDashboard/
│   │   │   │   │       └── IndividualDashboard/
│   │   │   │   ├── commerce/
│   │   │   │   │   ├── products/
│   │   │   │   │   │   ├── ProductCatalog/
│   │   │   │   │   │   ├── ProductDetail/
│   │   │   │   │   │   ├── ProductGrid/
│   │   │   │   │   │   ├── ProductCard/
│   │   │   │   │   │   ├── ProductFilters/
│   │   │   │   │   │   └── PricingDisplay/
│   │   │   │   │   ├── sku/
│   │   │   │   │   │   ├── SKUDetail/
│   │   │   │   │   │   ├── SKUGallery/
│   │   │   │   │   │   ├── SKUSpecifications/
│   │   │   │   │   │   └── SKUPricing/
│   │   │   │   │   ├── category/
│   │   │   │   │   │   ├── CategoryLinks/
│   │   │   │   │   │   ├── CategoryFilter/
│   │   │   │   │   │   └── CategoryBrowser/
│   │   │   │   │   ├── search/
│   │   │   │   │   │   ├── SearchBar/
│   │   │   │   │   │   ├── SearchResults/
│   │   │   │   │   │   ├── SearchFilters/
│   │   │   │   │   │   └── FindSection/
│   │   │   │   │   ├── cart/
│   │   │   │   │   │   ├── CartWidget/
│   │   │   │   │   │   ├── CartItems/
│   │   │   │   │   │   └── CartSummary/
│   │   │   │   │   ├── checkout/
│   │   │   │   │   │   ├── CheckoutForm/
│   │   │   │   │   │   ├── ShippingStep/
│   │   │   │   │   │   └── PaymentStep/
│   │   │   │   │   └── quotes/
│   │   │   │   │       ├── QuoteBuilder/
│   │   │   │   │       ├── QuoteRequest/
│   │   │   │   │       └── QuoteList/
│   │   │   │   ├── content/
│   │   │   │   │   ├── blog/
│   │   │   │   │   │   ├── BlogList/
│   │   │   │   │   │   ├── BlogPost/
│   │   │   │   │   │   ├── BlogCategories/
│   │   │   │   │   │   └── BlogSidebar/
│   │   │   │   │   ├── career/
│   │   │   │   │   │   ├── JobListing/
│   │   │   │   │   │   ├── JobDetail/
│   │   │   │   │   │   ├── ApplicationForm/
│   │   │   │   │   │   └── CareerHero/
│   │   │   │   │   └── company/
│   │   │   │   │       ├── AboutUs/
│   │   │   │   │       ├── CompanyHistory/
│   │   │   │   │       ├── TeamSection/
│   │   │   │   │       └── CompanyValues/
│   │   │   │   ├── marketing/
│   │   │   │   │   ├── homepage/
│   │   │   │   │   │   ├── HeroSection/
│   │   │   │   │   │   ├── CategorySection/
│   │   │   │   │   │   ├── OfferSection/
│   │   │   │   │   │   ├── Partners/
│   │   │   │   │   │   ├── ProductRecommendation/
│   │   │   │   │   │   ├── TestimonialSection/
│   │   │   │   │   │   ├── SectorSection/
│   │   │   │   │   │   └── WhySMSP/
│   │   │   │   │   ├── landing/
│   │   │   │   │   │   ├── LandingHero/
│   │   │   │   │   │   ├── ProductHighlight/
│   │   │   │   │   │   └── CTASection/
│   │   │   │   │   ├── microsite/
│   │   │   │   │   │   ├── MicrositeLayout/
│   │   │   │   │   │   ├── MicrositeNav/
│   │   │   │   │   │   └── MicrositeContent/
│   │   │   │   │   └── lead-form/
│   │   │   │   │       ├── LeadFormButton/
│   │   │   │   │       ├── LeadFormModal/
│   │   │   │   │       ├── ProductSearch/
│   │   │   │   │       ├── ContactInfoSection/
│   │   │   │   │       └── ShippingSection/
│   │   │   │   ├── support/
│   │   │   │   │   ├── livechat/
│   │   │   │   │   │   ├── ChatWidget/
│   │   │   │   │   │   ├── ChatInterface/
│   │   │   │   │   │   ├── MessageList/
│   │   │   │   │   │   ├── MessageInput/
│   │   │   │   │   │   ├── AgentProfile/
│   │   │   │   │   │   └── SocialLogin/
│   │   │   │   │   ├── ticket/
│   │   │   │   │   │   ├── TicketForm/
│   │   │   │   │   │   ├── TicketList/
│   │   │   │   │   │   └── TicketDetail/
│   │   │   │   │   ├── faq/
│   │   │   │   │   │   └── FAQSection/
│   │   │   │   │   └── contact/
│   │   │   │   │       ├── ContactForm/
│   │   │   │   │       ├── ContactInfo/
│   │   │   │   │       └── OrderingGuide/
│   │   │   │   ├── approval/
│   │   │   │   │   ├── ApprovalQueue/
│   │   │   │   │   ├── ApprovalForm/
│   │   │   │   │   ├── BudgetMonitor/
│   │   │   │   │   └── DepartmentBudget/
│   │   │   │   ├── compliance/
│   │   │   │   │   ├── certificates/
│   │   │   │   │   │   ├── CertificateViewer/
│   │   │   │   │   │   └── CertificateList/
│   │   │   │   │   ├── tax/
│   │   │   │   │   │   ├── TaxCalculator/
│   │   │   │   │   │   └── TaxInvoice/
│   │   │   │   │   └── legal/
│   │   │   │   │       ├── PrivacyPolicy/
│   │   │   │   │       └── TermsOfService/
│   │   │   │   └── logistics/
│   │   │   │       ├── shipping/
│   │   │   │       │   ├── ShippingCalculator/
│   │   │   │       │   └── ShippingOptions/
│   │   │   │       └── tracking/
│   │   │   │           └── TrackingInfo/
│   │   │   │
│   │   │   ├── shared/          # Shared Components
│   │   │   │   ├── forms/
│   │   │   │   │   ├── FormField/
│   │   │   │   │   ├── FormValidation/
│   │   │   │   │   └── MultiStepForm/
│   │   │   │   ├── tables/
│   │   │   │   │   ├── DataTable/
│   │   │   │   │   ├── TablePagination/
│   │   │   │   │   └── TableFilters/
│   │   │   │   ├── modals/
│   │   │   │   │   ├── Modal/
│   │   │   │   │   ├── Drawer/
│   │   │   │   │   └── Dialog/
│   │   │   │   ├── notifications/
│   │   │   │   │   ├── Toast/
│   │   │   │   │   ├── Alert/
│   │   │   │   │   └── Banner/
│   │   │   │   ├── navigation/
│   │   │   │   │   ├── Breadcrumb/
│   │   │   │   │   ├── Pagination/
│   │   │   │   │   └── Tabs/
│   │   │   │   ├── seo/
│   │   │   │   │   ├── MetaTags/
│   │   │   │   │   ├── SchemaMarkup/
│   │   │   │   │   └── OpenGraph/
│   │   │   │   ├── loaders/
│   │   │   │   │   ├── Skeleton/
│   │   │   │   │   ├── Spinner/
│   │   │   │   │   └── ProgressBar/
│   │   │   │   └── errors/
│   │   │   │       ├── ErrorBoundary/
│   │   │   │       ├── ErrorMessage/
│   │   │   │       └── NotFound/
│   │   │   │
│   │   │   ├── ui/              # Base UI Components (shadcn)
│   │   │   │   ├── accordion/
│   │   │   │   ├── badge/
│   │   │   │   ├── button/
│   │   │   │   ├── card/
│   │   │   │   ├── checkbox/
│   │   │   │   ├── dialog/
│   │   │   │   ├── dropdown-menu/
│   │   │   │   ├── input/
│   │   │   │   ├── label/
│   │   │   │   ├── select/
│   │   │   │   ├── separator/
│   │   │   │   ├── sheet/
│   │   │   │   ├── skeleton/
│   │   │   │   ├── switch/
│   │   │   │   ├── table/
│   │   │   │   ├── tabs/
│   │   │   │   ├── textarea/
│   │   │   │   └── tooltip/
│   │   │   │
│   │   │   └── layout/          # Layout components
│   │   │       ├── Header/
│   │   │       ├── Footer/
│   │   │       ├── MainLayout/
│   │   │       ├── DashboardLayout/
│   │   │       ├── AuthLayout/
│   │   │       └── ErrorLayout/
│   │   │
│   │   ├── hooks/              # React Hooks (domain-aligned)
│   │   │   ├── account/
│   │   │   │   ├── useAuth.js
│   │   │   │   ├── usePermissions.js
│   │   │   │   ├── useAccountType.js
│   │   │   │   ├── useProfile.js
│   │   │   │   └── useCredit.js
│   │   │   ├── commerce/
│   │   │   │   ├── useProducts.js
│   │   │   │   ├── useProductDetail.js
│   │   │   │   ├── useSKU.js
│   │   │   │   ├── useCart.js
│   │   │   │   ├── usePricing.js
│   │   │   │   ├── useCheckout.js
│   │   │   │   ├── useOrders.js
│   │   │   │   ├── useQuotes.js
│   │   │   │   ├── useSearch.js
│   │   │   │   ├── useSearchFilters.js
│   │   │   │   └── useCategories.js
│   │   │   ├── content/
│   │   │   │   ├── useBlogPosts.js
│   │   │   │   ├── useBlogCategories.js
│   │   │   │   ├── useCareerPosts.js
│   │   │   │   ├── useJobApplication.js
│   │   │   │   └── useCompanyInfo.js
│   │   │   ├── marketing/
│   │   │   │   ├── useLeadForm.js
│   │   │   │   ├── useCampaignTracking.js
│   │   │   │   ├── useUTMTracking.js
│   │   │   │   ├── useAnalytics.js
│   │   │   │   └── useLastSeenProducts.js
│   │   │   ├── support/
│   │   │   │   ├── useChat.js
│   │   │   │   ├── useMessages.js
│   │   │   │   ├── useChatWebSocket.js
│   │   │   │   ├── useTickets.js
│   │   │   │   ├── useAgentStatus.js
│   │   │   │   └── useContactForm.js
│   │   │   ├── approval/
│   │   │   │   ├── useApprovals.js
│   │   │   │   ├── useApprovalQueue.js
│   │   │   │   └── useBudgets.js
│   │   │   ├── compliance/
│   │   │   │   ├── useTaxCalculation.js
│   │   │   │   ├── useCertificates.js
│   │   │   │   └── useCompliance.js
│   │   │   ├── logistics/
│   │   │   │   ├── useShipping.js
│   │   │   │   ├── useShippingCalculator.js
│   │   │   │   └── useTracking.js
│   │   │   └── shared/
│   │   │       ├── useQuery.js
│   │   │       ├── useMutation.js
│   │   │       ├── useDebounce.js
│   │   │       ├── useWindowSize.js
│   │   │       ├── useScreenSize.js
│   │   │       └── useScrollPosition.js
│   │   │
│   │   ├── contexts/           # React Contexts (domain-aligned)
│   │   │   ├── account/
│   │   │   │   └── AuthContext.js
│   │   │   ├── commerce/
│   │   │   │   ├── CartContext.js
│   │   │   │   └── ProductContext.js
│   │   │   ├── marketing/
│   │   │   │   └── LeadFormContext.js
│   │   │   ├── support/
│   │   │   │   └── ChatContext.js
│   │   │   └── shared/
│   │   │       ├── ThemeContext.js
│   │   │       ├── LocaleContext.js
│   │   │       └── ModalContext.js
│   │   │
│   │   ├── middleware/          # Next.js Middleware
│   │   │   ├── auth.js          # Authentication checks
│   │   │   ├── permissions.js   # Permission validation
│   │   │   ├── domain-guard.js  # Domain boundary enforcement
│   │   │   └── locale.js        # Locale detection
│   │   │
│   │   ├── providers/           # React Providers
│   │   │   ├── ApolloProvider.js
│   │   │   ├── GoogleAuthProvider.js
│   │   │   ├── ZustandProvider.js
│   │   │   └── index.js
│   │   │
│   │   └── styles/             # Styles
│   │       ├── globals.css
│   │       ├── components/
│   │       ├── themes/
│   │       │   ├── default.css
│   │       │   └── dark.css
│   │       └── brand/
│   │           └── smsp-colors.css
│   │
│   ├── shared/                 # Shared utilities
│   │   ├── constants/
│   │   │   ├── routes.js
│   │   │   ├── permissions.js
│   │   │   ├── errors.js
│   │   │   └── domains.js        # Domain constants
│   │   ├── utils/
│   │   │   ├── validation.js
│   │   │   ├── formatting.js
│   │   │   ├── date.js
│   │   │   ├── security.js
│   │   │   ├── seo.js
│   │   │   └── analytics.js
│   │   ├── types/
│   │   │   ├── common.js
│   │   │   └── indonesia.js      # Indonesian-specific types
│   │   └── mapping/
│   │       └── route-domain-map.js
│   │
│   └── middleware.js            # Next.js middleware root
│
├── tests/                      # Test suite (12-factor: Dev/prod parity)
│   ├── unit/
│   │   ├── domains/
│   │   ├── application/
│   │   └── infrastructure/
│   ├── integration/
│   │   ├── repositories/
│   │   ├── services/
│   │   └── workflows/
│   ├── e2e/
│   │   ├── auth/
│   │   ├── ordering/
│   │   ├── approval/
│   │   └── fixtures/
│   ├── performance/
│   │   └── load-tests/
│   └── utils/
│       ├── testHelpers.js
│       └── mockData.js
│
├── scripts/                    # Utility scripts (12-factor: Admin processes)
│   ├── build/
│   │   ├── analyze.js
│   │   └── optimize.js
│   ├── deploy/
│   │   ├── staging.sh
│   │   └── production.sh
│   ├── migrate/
│   │   └── run-migrations.js
│   ├── seed/
│   │   └── seed-data.js
│   └── maintenance/
│       ├── backup.js
│       └── cleanup.js
│
├── docs/                       # Documentation
│   ├── api/
│   │   ├── rest.md
│   │   └── graphql.md
│   ├── architecture/
│   │   ├── overview.md
│   │   ├── ddd-guide.md
│   │   └── decisions/
│   ├── deployment/
│   │   ├── staging.md
│   │   └── production.md
│   └── development/
│       ├── setup.md
│       └── conventions.md
│
├── monitoring/                 # Monitoring configs (12-factor: Logs)
│   ├── grafana/
│   │   └── dashboards/
│   ├── prometheus/
│   │   └── alerts/
│   ├── sentry/
│   │   └── sentry.config.js
│   └── logging/
│       └── winston.config.js
│
├── security/                   # Security configurations
│   ├── ssl/
│   │   ├── certificates/
│   │   └── README.md
│   ├── policies/
│   │   ├── csp.js
│   │   └── cors.js
│   └── scanning/
│       └── sonarqube.properties
│
├── .vscode/                    # VSCode settings
│   ├── settings.json
│   ├── launch.json
│   └── extensions.json
│
├── package.json               # Dependencies (12-factor: Dependencies)
├── package-lock.json
├── tsconfig.json              # TypeScript config (if migrating)
├── next.config.js             # Next.js configuration
├── tailwind.config.js         # TailwindCSS configuration
├── postcss.config.js          # PostCSS configuration
├── jest.config.js             # Jest testing configuration
├── playwright.config.js       # E2E testing configuration
├── .eslintrc.js              # ESLint configuration
├── .prettierrc               # Prettier configuration
├── .gitignore
├── .env.example              # Environment template
├── Dockerfile                # Production Dockerfile
├── docker-compose.yml        # Local development
├── Makefile                  # Common commands
├── CLAUDE.md                 # AI assistance guide
└── README.md                 # Project documentation
```

## 12-Factor App Methodology Compliance

### Factor I: Codebase

- Single Git repository with clear branching strategy
- Feature branches, staging, and production deployments
- All code versioned including infrastructure configs

### Factor II: Dependencies

- All dependencies explicitly declared in `package.json`
- Lock file (`package-lock.json`) ensures reproducible builds
- No system-wide packages assumed

### Factor III: Config

- Environment variables for all configuration
- `.env` files for different environments
- Config validation on startup
- No hardcoded values in source code

### Factor IV: Backing Services

- All external services accessed via interfaces
- Easy swapping of implementations (e.g., Redis vs in-memory cache)
- Connection strings in environment variables

### Factor V: Build, Release, Run

- Clear separation via Docker and CI/CD pipelines
- Build stage: `npm run build`
- Release stage: Docker image with config
- Run stage: Container orchestration

### Factor VI: Processes

- Stateless application design
- Session data in external stores (Redis)
- No local file storage for user data

### Factor VII: Port Binding

- Next.js self-contained with port binding
- PORT environment variable configuration
- No web server dependencies

### Factor VIII: Concurrency

- Horizontal scaling ready
- Process types defined in Dockerfile
- Container orchestration support

### Factor IX: Disposability

- Fast startup with lazy loading
- Graceful shutdown handling
- No long-running initialization

### Factor X: Dev/Prod Parity

- Docker ensures environment consistency
- Same services used in all environments
- Minimal time gap between development and deployment

### Factor XI: Logs

- Structured logging to stdout
- Log aggregation via container platform
- No local log file management

### Factor XII: Admin Processes

- One-off tasks in `/scripts` directory
- Database migrations as separate processes
- Admin tasks run in identical environments

## Presentation-Domain Layer Mapping

### SEO-First Routing with DDD Principles

The app directory structure prioritizes SEO-friendly URLs while maintaining clean domain logic separation. This deliberate architectural decision ensures:

- **Shallow URL structures** for better search engine rankings
- **User-friendly paths** that match customer expectations
- **Pure domain logic** isolated from presentation concerns

### Route-to-Domain Mapping Strategy

```javascript
// src/shared/mapping/route-domain-map.js
export const ROUTE_DOMAIN_MAP = {
  // Account Domain
  '/login': 'account',
  '/register/*': 'account',
  '/upgrade/*': 'account',
  '/dashboard/*': 'account',
  '/profile/*': 'account',

  // Commerce Domain
  '/produk/*': 'commerce',
  '/*/sku/*': 'commerce',
  '/kategori/*': 'commerce',
  '/search/*': 'commerce',
  '/find/*': 'commerce',
  '/cart/*': 'commerce',
  '/checkout/*': 'commerce',
  '/rfq/*': 'commerce',
  '/orders/*': 'commerce',
  '/quotes/*': 'commerce',

  // Content Domain
  '/blog/*': 'content',
  '/karir/*': 'content',
  '/tentang-kami': 'content',

  // Marketing Domain
  '/': 'marketing',           // Homepage
  '/a/*': 'marketing',        // Ad landing pages
  '/ms/*': 'marketing',       // Microsites
  '/terima-kasih': 'marketing',

  // Support Domain
  '/kontak-kami': 'support',
  '/cara-pemesanan': 'support',
  '/faq': 'support',
  '/chat/*': 'support',
  '/tickets/*': 'support',

  // Approval Domain
  '/approvals/*': 'approval',
  '/budgets/*': 'approval',

  // Compliance Domain
  '/kebijakan-privasi': 'compliance',
  '/syarat-dan-ketentuan': 'compliance',

  // Logistics Domain (embedded in commerce)
  // Handled within checkout and order tracking
};

// Route groups for middleware
export const AUTH_REQUIRED_ROUTES = [
  '/dashboard/*',
  '/profile/*',
  '/cart/*',
  '/checkout/*',
  '/orders/*',
  '/quotes/*',
  '/tickets/*',
  '/approvals/*',
  '/budgets/*',
];

export const COMPANY_ONLY_ROUTES = [
  '/dashboard/company/*',
  '/approvals/*',
  '/budgets/*',
  '/rfq/*',
];
```

### Implementation Pattern

1. **Presentation Layer** (app directory) handles:
   - SEO-optimized routing
   - Page structure and layouts
   - Data fetching orchestration
   - UI state management

2. **Application Layer** bridges by:
   - Mapping routes to appropriate use cases
   - Transforming domain data for presentation
   - Handling cross-domain workflows

3. **Domain Layer** maintains:
   - Pure business logic
   - Domain entities and value objects
   - Business rules and invariants

This approach provides the best of both worlds: maintaining SEO requirements while preserving clean domain boundaries.

## Key Architectural Benefits

### 1. Domain-Driven Design Benefits

- Clear separation of business logic from infrastructure
- Easy to understand and modify business rules
- Natural boundaries for microservices evolution

### 2. Clean Architecture Layers

- **Domain**: Pure business logic, no dependencies
- **Application**: Use cases and orchestration
- **Infrastructure**: External integrations and persistence
- **Presentation**: UI components and API routes

### 3. Scalability Paths

- Vertical: Add more resources to containers
- Horizontal: Scale specific bounded contexts
- Microservices: Extract domains as separate services

### 4. Indonesian Market Readiness

- Dedicated validation for KTP/NPWP
- Tax compliance integrated from the start
- Multi-island logistics consideration
- Local payment gateway support

### 5. B2B Feature Support

- Multi-user architecture built-in
- Approval workflows as first-class feature
- Credit management integrated
- Department and budget controls

### 6. Web Chat & Support Features

- **Real-time Communication**: WebSocket-based chat for instant messaging
- **Multi-channel Support**: Integration with WhatsApp Business, web chat, and ticketing
- **Agent Management**: Routing, assignment, and workload distribution
- **Chatbot Integration**: Automated responses for common inquiries
- **Context Preservation**: Chat history linked to customer accounts and orders
- **Escalation Workflow**: Seamless chat-to-ticket conversion for complex issues
- **Analytics & Metrics**: Customer satisfaction tracking and agent performance

## Implementation Phases

### Phase 1: MVP Foundation

```text
Focus on:
- Basic domain entities (Account, Product, Order)
- Simple repositories
- Core use cases
- Essential UI components
- Basic chat widget integration
```

### Phase 2: B2B Enhancement

```text
Add:
- Company accounts and multi-user
- Approval workflows
- Credit features
- Bulk pricing
- Advanced chat features (agent routing, departments)
```

### Phase 3: Compliance & Integration

```text
Implement:
- Tax calculation and e-Faktur
- Certificate management
- Payment gateway integrations
- Shipping integrations
- WhatsApp Business integration
- Ticketing system integration
```

### Phase 4: Advanced Features

```text
Complete:
- Full DDD with events
- CQRS for complex queries
- Event sourcing for audit
- Advanced analytics
- AI-powered chatbot
- Omnichannel support dashboard
```

## Development Guidelines

### 1. Start Simple

- Begin with basic CRUD operations
- Add complexity gradually
- Focus on working software first

### 2. Test Everything

- Unit tests for domain logic
- Integration tests for workflows
- E2E tests for critical paths

### 3. Monitor from Day One

- Structured logging
- Performance metrics
- Error tracking

### 4. Security First

- Input validation at all layers
- Authentication and authorization
- Data encryption for sensitive info

## Presentation Layer Alignment Summary

### Key Improvements Made

1. **Domain-Aligned Routing**
   - Routes grouped by domain using Next.js route groups
   - Clear separation between public and authenticated routes
   - Domain-specific layouts for context isolation

2. **Component Organization**
   - Components organized under `features/` by domain
   - Each domain has its own component hierarchy
   - Shared components truly domain-agnostic

3. **API Route Structure**
   - API routes mirror domain boundaries
   - Clear path from route → domain → use case
   - Centralized webhook handling

4. **Hook Domain Alignment**
   - Hooks organized by domain matching backend structure
   - Domain-specific hooks for data fetching
   - Shared hooks for cross-cutting concerns

5. **Context Isolation**
   - Contexts organized by domain
   - Domain boundaries respected in state management
   - Shared contexts only for truly global state

6. **Middleware Layer**
   - Authentication and authorization checks
   - Domain boundary enforcement
   - Route protection based on account type

This structure ensures:

- **Clear domain boundaries** from UI to backend
- **Consistent mental model** across all layers
- **Easy navigation** between related code
- **Scalable architecture** for future growth
- **Type safety** through consistent naming

The alignment between presentation and domain layers creates a cohesive architecture that supports both current requirements and future evolution of the SMS Perkasa B2B platform.
