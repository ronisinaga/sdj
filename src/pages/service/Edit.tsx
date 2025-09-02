import { ContentHeader } from '@components';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@profabric/react-components';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css'

const Edit = () => {
  const [t] = useTranslation();
  const navigate = useNavigate();
  const back = () => {
        navigate('/service');
    };
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  return (
    <div>
      <ContentHeader title={t("pageheader.label.service.edit")} />
      <section className="content">
        <div className="container-fluid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">{t("pageheader.label.service.edit")}</h3>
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
                    {t("form.label.service.servicetype")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Baptis</option>
                      <option value="2">Sidi</option>
                      <option value="3">Pernikahan</option>
                      <option value="4">Kematian</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.service.congregation")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Jemaat 1</option>
                      <option value="2">Jemaat 2</option>
                      <option value="3">Jemaat 3</option>
                      <option value="4">Jemaat 4</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.service.startdate")}
                  </label>
                  <div className="col-sm-10">
                    <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.service.enddate")}
                  </label>
                  <div className="col-sm-10">
                    <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.service.church")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.service.church")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.service.pastor")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.service.pastor")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.service.additional")}
                  </label>
                  <div className="col-sm-10">
                    <textarea
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.service.additional")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <div className="offset-sm-2 col-sm-10">
                    <Button variant="danger" className='mr-2'>{t("general.label.update")}</Button>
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

export default Edit;
