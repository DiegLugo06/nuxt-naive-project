export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const target = config.public.apiBaseUrl || 'http://localhost:5000'
  
  // Get the path after /api
  const path = getRouterParam(event, '_') || ''
  const query = getQuery(event)
  const queryString = new URLSearchParams(query as any).toString()
  const fullPath = `/${path}${queryString ? `?${queryString}` : ''}`
  
  // Get request body for POST/PUT/PATCH requests
  let body = undefined
  if (['POST', 'PUT', 'PATCH'].includes(event.node.req.method || '')) {
    try {
      body = await readBody(event)
    } catch (e) {
      // Body might be empty or already read
    }
  }
  
  // Forward the request to the backend
  try {
    const response = await $fetch(fullPath, {
      baseURL: target,
      method: event.node.req.method as any,
      headers: {
        ...Object.fromEntries(
          Object.entries(event.node.req.headers).filter(([key]) => 
            !['host', 'connection', 'content-length'].includes(key.toLowerCase())
          )
        )
      },
      body: body,
    })
    
    return response
  } catch (error: any) {
    // Forward error response
    throw createError({
      statusCode: error.statusCode || error.status || 500,
      statusMessage: error.statusMessage || error.message || 'Proxy Error',
      data: error.data || error
    })
  }
})

