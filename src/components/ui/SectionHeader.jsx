import Icon from './Icon.jsx';

/**
 * Centered or left-aligned section header: eyebrow + heading + rule + optional lead.
 */
export default function SectionHeader({ eyebrow, icon, title, lead, centered = true, as: Tag = 'h2' }) {
  return (
    <div className={centered ? 'sec-head' : ''}>
      {eyebrow && (
        <span className="eyebrow">
          {icon && <span className="i"><Icon name={icon} size={16} /></span>}
          {eyebrow}
        </span>
      )}
      <Tag>{title}</Tag>
      <hr className={`rule${centered ? ' c' : ''}`} />
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
