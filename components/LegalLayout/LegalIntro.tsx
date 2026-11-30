/**
 * Opening paragraphs of a policy page: Body L, Prime, 24 px (110%, −0.5)
 * on desktop, 18 px (120%, −0.2) below; 16 px apart.
 */
export default function LegalIntro({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4 text-lg leading-[120%] tracking-[-0.2px] text-prime lg:text-2xl lg:leading-[110%] lg:tracking-[-0.5px]">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}
