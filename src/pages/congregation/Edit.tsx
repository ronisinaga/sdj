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
        navigate('/congregation');
    };
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  return (
    <div>
      <ContentHeader title={t("pageheader.label.congregation.edit")} />
      <section className="content">
        <div className="container-fluid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">{t("pageheader.label.congregation.edit")}</h3>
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
                    {t("form.label.congregation.code")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.code")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.fullname")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.fullname")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.placeofbirth")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.placeofbirth")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.dateofbirth")}
                  </label>
                  <div className="col-sm-10">
                    <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.gender")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="Pria">Pria</option>
                      <option value="Wanita">Wanita</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.ethnic")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.ethnic")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.religion")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Kristen Protestan</option>
                      <option value="2">Kristen Katolik</option>
                      <option value="3">Islam</option>
                      <option value="4">Hindu</option>
                      <option value="5">Budha</option>
                      <option value="6">Konghucu</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.regional")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Regional 1</option>
                      <option value="2">Regional 2</option>
                      <option value="3">Regional 3</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.lasteducation")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.lasteducation")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.occupation")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.occupation")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.placeofdeath")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.occupation")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.dateofdeath")}
                  </label>
                  <div className="col-sm-10">
                    <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.maritalstatus")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Menikah</option>
                      <option value="2">Belum Menikah</option>
                      <option value="3">Cerai Hidup</option>
                      <option value="4">Cerai Mati</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.homephone")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.homephone")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.mobilephone")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.mobilephone")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.email")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.email")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.parentcode")}
                  </label>
                  <div className="col-sm-10">
                    <input
                      type="text"
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.parentcode")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.parentrelation")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Ayah</option>
                      <option value="2">Ibu</option>
                      <option value="3">Kakek</option>
                      <option value="4">Nenek</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.emergencycontact")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Kontak 1</option>
                      <option value="2">Kontak 2</option>
                      <option value="3">Kontak 3</option>
                      <option value="4">Kontak 4</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.address")}
                  </label>
                  <div className="col-sm-10">
                    <textarea
                      className="form-control"
                      id="inputName"
                      placeholder={t("form.label.congregation.address")}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.memberstatus")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Aktif</option>
                      <option value="2">Tidak Aktif</option>
                    </select>
                  </div>
                </div>
                <div className="form-group row">
                  <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.verification")}
                  </label>
                  <div className="col-sm-10">
                    <select className="form-control">
                      <option value="1">Ya</option>
                      <option value="2">Tidak</option>
                    </select>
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
