/**
 * @public
 */
export async function openSidePanel(
  tabId: number,
): Promise<{ opened: boolean }> {
  // @ts-expect-error thriveosIsOpen is a ThriveOS-specific API
  const isAlreadyOpen = await chrome.sidePanel.thriveosIsOpen({ tabId })
  if (isAlreadyOpen) {
    return { opened: true }
  }
  // @ts-expect-error thriveosToggle is a ThriveOS-specific API
  return await chrome.sidePanel.thriveosToggle({ tabId })
}

/**
 * @public
 */
export async function toggleSidePanel(
  tabId: number,
): Promise<{ opened: boolean }> {
  // @ts-expect-error thriveosToggle is a ThriveOS-specific API
  return await chrome.sidePanel.thriveosToggle({ tabId })
}
