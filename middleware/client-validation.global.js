export default defineNuxtRouteMiddleware(async (to, from) => {
  // Skip middleware for these public routes
  const PUBLIC_ROUTES = new Set([
    "/",
    "/index",
    "/login",
    "/marketplace_landing",
    "/my-documents",
    "/quote-generator",
    "/contact-form"
  ]);

  // Early return for public routes
  if (PUBLIC_ROUTES.has(to.path)) {
    return;
  }

  try {
    // Initialize stores (only what we have)
    const clientStore = useClientStore();
    const motorcycleStore = useMotorcycleStore();

    // Fetch motorcycles if they haven't been fetched yet (only on client side)
    if (import.meta.client) {
      if (!motorcycleStore.motorcycles || motorcycleStore.motorcycles.length === 0) {
        try {
          await motorcycleStore.fetchMotorcycles();
        } catch (error) {
          console.error("Error fetching motorcycles:", error);
          // Don't block navigation if motorcycle fetch fails
        }
      }

      // Handle motorcycle ID from query params
      const motorcycleId = parseInt(
        to.query.motorcycle_id || to.params.motorcycle_id || 0
      );

      if (motorcycleId && motorcycleId > 0) {
        motorcycleStore.motorcycleId = motorcycleId;
      }

      // Handle brand ID from query params
      const brandId = parseInt(to.query.brand_id || to.params.brand_id || 0);
      if (brandId && brandId > 0 && motorcycleStore.fetchBrandName) {
        try {
          const brandName = await motorcycleStore.fetchBrandName(brandId);
          if (brandName) {
            motorcycleStore.brandName = brandName;
            // Validate brand consistency after setting brandName
            if (motorcycleStore.validateBrandConsistency) {
              motorcycleStore.validateBrandConsistency();
            }
          }
        } catch (error) {
          console.error("Error fetching brand name:", error);
        }
      }
    }

    // Basic client validation - redirect to login if no client and trying to access protected route
    const hasClient = !!(clientStore.client && clientStore.client.id);
    const isPublicRoute = PUBLIC_ROUTES.has(to.path);

    if (!hasClient && !isPublicRoute && to.path !== "/login") {
      return navigateTo("/login");
    }

    // If client exists and trying to access login, redirect to marketplace
    if (hasClient && to.path === "/login") {
      return navigateTo("/marketplace_landing");
    }
  } catch (error) {
    console.error("Middleware error:", error);
    // Don't block navigation on middleware errors
    // In production, you might want to redirect to an error page
  }
});

