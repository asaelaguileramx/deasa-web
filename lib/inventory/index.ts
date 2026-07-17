import type { InventoryProvider } from "./types";
import { MockInventoryProvider } from "./mock-provider";
import { siteConfig } from "@/lib/config";

/**
 * Single swap point. Today: mock. Tomorrow: when the official DealerCenter feed
 * exists, add DealerCenterFeedProvider and return it here based on env. Nothing
 * else in the app changes.
 */
let instance: InventoryProvider | null = null;

export function getInventoryProvider(): InventoryProvider {
  if (instance) return instance;
  switch (siteConfig.inventoryProviderName) {
    // case "feed": instance = new DealerCenterFeedProvider(); break;   // future
    case "mock":
    default:
      instance = new MockInventoryProvider();
  }
  return instance;
}

export * from "./types";
