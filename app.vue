<template>
    <ClientOnly>
        <template #default>
            <n-message-provider>
                <NuxtLayout>
                    <NuxtPage />
                </NuxtLayout>
            </n-message-provider>
        </template>
        <template #fallback>
            <NuxtLayout>
                <NuxtPage />
            </NuxtLayout>
        </template>
    </ClientOnly>
</template>
