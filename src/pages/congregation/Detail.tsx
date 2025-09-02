import { ContentHeader } from '@components';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Detail = () => {
  const [t] = useTranslation();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const back = () => {
    navigate('/congregation');
  };
  
  return (
    <div>
      <ContentHeader title={t("pageheader.label.congregation.detail")} />
      <section className="content">
        <div className="container-fluid">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">{t("pageheader.label.congregation.detail")}</h3>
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
              <button type="button" className="btn btn-primary mb-2" onClick={back}>{t("general.label.back")}</button>
              <form className="form-horizontal">
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.code")}
                </label>
                <div className="col-sm-10">
                    <label>Code-1</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.fullname")}
                </label>
                <div className="col-sm-10">
                    <label>Nama Lengkap 1</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.placeofbirth")}
                </label>
                <div className="col-sm-10">
                    <label>Tangerang Selatan</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.dateofbirth")}
                </label>
                <div className="col-sm-10">
                    <label>10 Juli 1990</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.gender")}
                </label>
                <div className="col-sm-10">
                    <label>Pria</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.ethnic")}
                </label>
                <div className="col-sm-10">
                    <label>Batak</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.religion")}
                </label>
                <div className="col-sm-10">
                    <label>Kristen Protestan</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.regional")}
                </label>
                <div className="col-sm-10">
                    <label>Regional 1</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.lasteducation")}
                </label>
                <div className="col-sm-10">
                    <label>S-1</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.occupation")}
                </label>
                <div className="col-sm-10">
                    <label>ASN</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.placeofdeath")}
                </label>
                <div className="col-sm-10">
                    <label>-</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.dateofdeath")}
                </label>
                <div className="col-sm-10">
                    <label>-</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.maritalstatus")}
                </label>
                <div className="col-sm-10">
                    <label>Menikah</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.homephone")}
                </label>
                <div className="col-sm-10">
                    <label>(021) 99887766</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.mobilephone")}
                </label>
                <div className="col-sm-10">
                    <label>08123456789</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.email")}
                </label>
                <div className="col-sm-10">
                    <label>user1@gmail.com</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.parentcode")}
                </label>
                <div className="col-sm-10">
                    <label>Parent-1</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.parentrelation")}
                </label>
                <div className="col-sm-10">
                    <label>Ayah</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.emergencycontact")}
                </label>
                <div className="col-sm-10">
                    <label>Kontak Darurat 1</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.address")}
                </label>
                <div className="col-sm-10">
                    <label>Alamat Lengkap 1</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.memberstatus")}
                </label>
                <div className="col-sm-10">
                    <label>Aktif</label>
                </div>
                </div>
                <div className="form-group row">
                <label htmlFor="inputName" className="col-sm-2 col-form-label">
                    {t("form.label.congregation.verification")}
                </label>
                <div className="col-sm-10">
                    <label>Ya</label>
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

export default Detail;