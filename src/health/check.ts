/** Health check for task #8: [Task] Implement core change for #6 */
export type HealthStatus = {
  status: "ok";
  timestamp: string;
};

export function getHealthStatus(): HealthStatus {
  return { status: "ok", timestamp: new Date().toISOString() };
}
