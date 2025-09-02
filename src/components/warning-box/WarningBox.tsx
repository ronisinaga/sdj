import { Button } from '@profabric/react-components';
import { useTranslation } from 'react-i18next';

export interface WarningBoxProps {
  title: string;
  text: string;
  position: string;
  isOpen: boolean;
  onYes: () => void;
  onNo: () => void;
}

const WarningBox = ({
  text,
  title,
  position,
  isOpen,
  onYes,
  onNo
}:WarningBoxProps) => {

  const [t] = useTranslation();
  if (!isOpen) return null;

  return (
      <div className="card">
        <div className="card-header">
            <h3 className="card-title">{title}</h3>
        </div>
        <div className="card-body">
            <p>{text}</p>
            <Button variant="danger" className='mr-2' onClick={onYes}>{t("general.label.yes")}</Button>
            <Button variant="success" onClick={onNo}>{t("general.label.close")}</Button>
        </div>
      </div>
    );
};

export default WarningBox;