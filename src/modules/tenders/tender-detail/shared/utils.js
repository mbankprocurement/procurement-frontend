/**
 * Downloads all proposal files for a given tender and response
 * @param {string} tenderId - The tender ID
 * @param {string} responseId - The response/proposal ID
 */
export function downloadProposalFiles(tenderId, responseId) {
  const { VITE_API_URL } = import.meta.env;
  window.open(
    `${VITE_API_URL}/download-tender-files?tenderId=${tenderId}&responseId=${responseId}`,
  );
}
