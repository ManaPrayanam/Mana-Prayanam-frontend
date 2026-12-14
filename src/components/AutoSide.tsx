import autoRoad from '../assets/auto-road-3d.png';

/** Reference-based 3D auto. Intrinsic dimensions preserve the vehicle proportions. */
export default function AutoSide({ className }: { className?: string }) {
  return <img className={className} src={autoRoad} width={1536} height={1024} alt="Yellow and green auto-rickshaw" style={{ objectFit: 'contain' }} />;
}
