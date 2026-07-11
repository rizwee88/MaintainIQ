export function diagnoseComplaint(complaint) {
  return {
    title: complaint.includes('thread') ? 'Frequent Thread Breakage on Head 4' : 'Machine Diagnostics Report',
    category: 'Thread Handling Issue',
    priority: 'High',
    possibleCauses: ['Incorrect Thread Tension', 'Damaged Needle', 'Worn Thread Guide'],
    checks: ['Inspect Needle', 'Check Thread Path', 'Verify Tension'],
    recommendations: ['Replace Damaged Needle', 'Lubricate Guide', 'Perform Calibration']
  };
}
