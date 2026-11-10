
export default defineEventHandler(async (event) => {
    try {
        const data: any = await $fetch("https://api.github.com/repos/Drackin/Draconv/releases/latest")

        return {
            version: data.tag_name,
            // filtering assets doesn't include .sig
            downloads: {
                // exe and msi
                windows: data.assets.filter((asset: any) => asset.name.endsWith(".exe") || asset.name.endsWith(".msi")).map((asset: any) => ({
                    // name: .EXE and .MSI
                    name: asset.name.endsWith(".exe") ? "Setup .EXE" : "Setup .MSI",
                    value: asset.name,
                    url: asset.browser_download_url,
                })),
                // deb rpm appimage
                linux: data.assets.filter((asset: any) => asset.name.endsWith(".deb") || asset.name.endsWith(".rpm") || asset.name.endsWith(".AppImage")).map((asset: any) => ({
                    // name: .DEB, .RPM and .APPIMAGE
                    name: asset.name.endsWith(".deb") ? ".DEB Package" : asset.name.endsWith(".rpm") ? ".RPM Package" : ".AppImage",
                    value: asset.name,
                    url: asset.browser_download_url,
                })),
                // dmg and app
                macos: data.assets.filter((asset: any) => asset.name.endsWith(".dmg") || asset.name.endsWith(".app.tar.gz")).map((asset: any) => ({
                    // name: DMG and APP (app.tar.gz)
                    name: asset.name.endsWith(".dmg") ? (asset.name.includes("arm64") ? "Apple Silicon .DMG" : "Intel x64 .DMG") : (asset.name.includes("arm64") ? "Apple Silicon .TAR.GZ" : "Intel x64 .TAR.GZ"),
                    value: asset.name,
                    url: asset.browser_download_url,
                })).sort((a: any, b: any) => a.name.localeCompare(b.name)), // sort by name
            }
        }
    } catch (e) {
        console.error("Github fetch error:", e);
        throw createError({
            statusCode: 500,
            message: "Cannot get update file."
        });
    }
})