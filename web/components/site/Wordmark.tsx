/** Wordmark tipografico: "Hash" en Space Grotesk, "Pool" en mono. */
export function Wordmark({ grande = false }: { grande?: boolean }) {
  return (
    <span className={`wordmark${grande ? " grande" : ""}`}>
      Hash<span>Pool</span>
    </span>
  );
}
