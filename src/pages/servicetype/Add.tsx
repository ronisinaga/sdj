import { ContentHeader } from '@components';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@profabric/react-components';

const Add = () => {
  const [t] = useTranslation();
  const navigate = useNavigate();
  const back = () => {
        navigate('/servicetype');
    };
  return (
    <div>
      <ContentHeader title={t("pageheader.label.regional.add")} />
      <section className="content">
        <div className="container-fluid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">{t("pageheader.label.regional.add")}</h3>
              <div className="card-tools">
                <button
                  type="button"
                  className="btn btn-tool"
                  data-widget="collapse"
                  data-toggle="tooltip"
                  title="Collapse"
                >
                  <i className="fa fa-minus" />
                </button>
                <button
                  type="button"
                  className="btn btn-tool"
                  data-widget="remove"
                  data-toggle="tooltip"
                  title="Remove"
                >
                  <i className="fa fa-times" />
                </button>
              </div>
            </div>
            <div className="card-body">
              <form className="form-horizontal">
                      <div className="form-group row">
                        <label htmlFor="inputName" className="col-sm-2 col-form-label">
                          {t("form.label.regional.name")}
                        </label>
                        <div className="col-sm-10">
                          <input
                            type="text"
                            className="form-control"
                            id="inputName"
                            placeholder={t("form.label.regional.name")}
                          />
                        </div>
                      </div>
                      <div className="form-group row">
                        <label htmlFor="inputName" className="col-sm-2 col-form-label">
                          {t("form.label.regional.description")}
                        </label>
                        <div className="col-sm-10">
                          <textarea
                            className="form-control"
                            id="inputName"
                            placeholder={t("form.label.regional.description")}
                          />
                        </div>
                      </div>
                      <div className="form-group row">
                        <div className="offset-sm-2 col-sm-10">
                          <Button variant="danger" className='mr-2'>{t("general.label.save")}</Button>
                          <Button variant="success" onClick={back}>{t("general.label.back")}</Button>
                        </div>
                      </div>
                    </form>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Add;
