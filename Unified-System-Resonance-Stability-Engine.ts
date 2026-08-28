// Unified-System-Resonance-Stability-Engine.ts
// SAIA-Class 300 — deterministic resonance stability engine.

export interface ResonancePacket {
  packetId: string;
  engineId: string;
  waveform: number[];       // simplified numeric representation
  domain: string;
  timestampIso: string;
}

export type ResonanceStatus =
  | "STABLE"
  | "MINOR_DISTORTION"
  | "MAJOR_DISTORTION"
  | "UNSTABLE";

export interface ResonanceRuling {
  rulingId: string;
  packetId: string;
  status: ResonanceStatus;
  details: string;
  issuedAtIso: string;
  issuedByEngineId: string;
}

export interface ResonanceStabilityConfig {
  engineId: string;
  minorThreshold: number;
  majorThreshold: number;
}

export class UnifiedSystemResonanceStabilityEngine {
  private readonly config: ResonanceStabilityConfig;

  constructor(config: ResonanceStabilityConfig) {
    this.config = config;
  }

  public evaluate(packet: ResonancePacket): ResonanceRuling {
    const status = this.resolveStatus(packet);

    return {
      rulingId: this.generateRulingId(packet),
      packetId: packet.packetId,
      status,
      details: this.describe(status),
      issuedAtIso: new Date().toISOString(),
      issuedByEngineId: this.config.engineId,
    };
  }

  private resolveStatus(packet: ResonancePacket): ResonanceStatus {
    if (!packet.waveform || packet.waveform.length === 0) {
      return "UNSTABLE";
    }

    const variance = this.computeVariance(packet.waveform);

    if (variance < this.config.minorThreshold) return "STABLE";
    if (variance < this.config.majorThreshold) return "MINOR_DISTORTION";
    if (variance < this.config.majorThreshold * 2) return "MAJOR_DISTORTION";

    return "UNSTABLE";
  }

  private computeVariance(values: number[]): number {
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    return values.reduce((sum, v) => sum + Math.abs(v - avg), 0) / values.length;
  }

  private describe(status: ResonanceStatus): string {
    switch (status) {
      case "STABLE":
        return "Resonance stable and balanced.";
      case "MINOR_DISTORTION":
        return "Minor resonance distortion detected.";
      case "MAJOR_DISTORTION":
        return "Major resonance distortion requiring correction.";
      case "UNSTABLE":
        return "Resonance unstable; propagation must be halted.";
    }
  }

  private generateRulingId(packet: ResonancePacket): string {
    return `RESONANCE-${this.config.engineId}-${packet.packetId}-${Date.now()}`;
  }
}

export const DEFAULT_RESONANCE_STABILITY_CONFIG: ResonanceStabilityConfig = {
  engineId: "Unified-System-Resonance-Stability-Engine-Class-300",
  minorThreshold: 5,
  majorThreshold: 15,
};
