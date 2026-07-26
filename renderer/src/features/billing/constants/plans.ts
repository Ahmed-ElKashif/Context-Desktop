export type PlanId = "sandbox" | "startup" | "growth" | "embed";
export type BillingCycle = "monthly" | "annual";

export interface PlanDetails {
  price: number | "Custom";
  baseDocs: number;
  baseTokens: number;
  storageGB: number;
  maxFileSizeMB: number;
  storageRatePerGB: number;        // EGP per extra GB/mo (persistent add-on); 0 = hard limit
  hasStorageOverage: boolean;
  maxStorageOverageGB: number;     // max GB add-ons allowed; 0 = no overage
  docRate: number;
  tokenRatePer100k: number;        // EGP per 100k overage tokens
  hasDocOverage: boolean;
  hasTokenOverage: boolean;
  maxTokenOverageBlocks: number;   // hard cap on monthly overage blocks; 0 = no overage
  canUsePrettify: boolean;
  canUseSynthesis: boolean;
  canUseComparison: boolean;
  canUseOrganizer: boolean;
  canUseExportLocal: boolean;
  canUseSuggestedFocus: boolean;
  canUseBulkDownload: boolean;
}

// Token overage alerts: 75% → email, 90% → email + in-app, 100% → overage starts, cap → hard stop
// Storage add-ons: persistent monthly subscriptions (auto-renew), blocked at hard ceiling

export const getPlanDetails = (
  planId: PlanId,
  cycle: BillingCycle,
): PlanDetails => {
  switch (planId) {
    case "sandbox":
      return {
        price: 0,
        baseDocs: 100,
        baseTokens: 100000,
        storageGB: 1,
        maxFileSizeMB: 10,
        storageRatePerGB: 0,
        hasStorageOverage: false,
        maxStorageOverageGB: 0,      // hard block at 1 GB
        docRate: 0,
        tokenRatePer100k: 0,
        hasDocOverage: false,
        hasTokenOverage: false,
        maxTokenOverageBlocks: 0,    // hard stop at 100k
        canUsePrettify: false,
        canUseSynthesis: false,
        canUseComparison: false,
        canUseOrganizer: false,
        canUseExportLocal: false,
        canUseSuggestedFocus: false,
        canUseBulkDownload: true,
      };
    case "growth":
      return {
        price: cycle === "annual" ? 1490 : 1990,
        baseDocs: Infinity,
        baseTokens: 1500000,
        storageGB: 10,
        maxFileSizeMB: 50,
        storageRatePerGB: 100,       // 100 EGP/GB/mo persistent add-on
        hasStorageOverage: true,
        maxStorageOverageGB: 3,      // max 3 GB add-on → 13 GB hard ceiling
        docRate: 0,
        tokenRatePer100k: 100,       // 100 EGP per 100k overage tokens
        hasDocOverage: false,
        hasTokenOverage: true,
        maxTokenOverageBlocks: 5,    // max 5 blocks → 2M total hard stop
        canUsePrettify: true,
        canUseSynthesis: true,
        canUseComparison: true,
        canUseOrganizer: true,
        canUseExportLocal: true,
        canUseSuggestedFocus: true,
        canUseBulkDownload: true,
      };
    case "embed":
      return {
        price: "Custom",
        baseDocs: Infinity,
        baseTokens: Infinity,
        storageGB: Infinity,
        maxFileSizeMB: Infinity,
        storageRatePerGB: 0,
        hasStorageOverage: false,
        maxStorageOverageGB: 0,
        docRate: 0,
        tokenRatePer100k: 0,
        hasDocOverage: false,
        hasTokenOverage: false,
        maxTokenOverageBlocks: 0,
        canUsePrettify: true,
        canUseSynthesis: true,
        canUseComparison: true,
        canUseOrganizer: true,
        canUseExportLocal: true,
        canUseSuggestedFocus: true,
        canUseBulkDownload: true,
      };
    case "startup":
    default:
      return {
        price: cycle === "annual" ? 599 : 799,
        baseDocs: Infinity,
        baseTokens: 500000,
        storageGB: 5,
        maxFileSizeMB: 50,
        storageRatePerGB: 150,       // 150 EGP/GB/mo persistent add-on
        hasStorageOverage: true,
        maxStorageOverageGB: 2,      // max 2 GB add-on → 7 GB hard ceiling
        docRate: 0,
        tokenRatePer100k: 150,       // 150 EGP per 100k overage tokens
        hasDocOverage: false,
        hasTokenOverage: true,
        maxTokenOverageBlocks: 3,    // max 3 blocks → 800k total hard stop
        canUsePrettify: true,
        canUseSynthesis: true,
        canUseComparison: true,
        canUseOrganizer: true,
        canUseExportLocal: true,
        canUseSuggestedFocus: true,
        canUseBulkDownload: true,
      };
  }
};
