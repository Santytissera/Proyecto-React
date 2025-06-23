import React from 'react'
export default function ArticulosRegistro({
    AccionABMC,
    Categorias,
    Item,
    Grabar,
    Volver
}) {
    if (!Item) return null;
    return (
        <form>
            <div className="container-fluid">
                <fieldset disabled={AccionABMC === "C"}>
                    <div className="row">
                        <div className="col-sm4 col-md-3 offset-md-1">
                            <label htmlFor="Nombre" className="col-form-label">Nombre <span className="text-danger">*</span>:
                            </label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <input type="text"
                                    name = "Nombre"
                                    value={Item?.Nombre}
                                    autoFocus
                                    className="form-control"
                                    />
                        </div>                 
                    </div>
                    <div className="row">
                        <div className="col-sm4 col-md-3 offset-md-1">
                            <label htmlFor="Precio" className="col-form-label">Precio <span className="text-danger">*</span>:
                            </label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <input type="number"
                                    step=".01"
                                    name = "Precio"
                                    value={Item.Nombre}
                                    className="form-control"
                            />
                        </div>                 
                    </div>
                    <div className="row">
                        <div className="col-sm4 col-md-3 offset-md-1">
                            <label htmlFor="Stock" className="col-form-label">Stock <span className="text-danger">*</span>:
                            </label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <input type="number"
                                    name = "Stock"
                                    value={Item.Stock}
                                    className="form-control"
                            />
                        </div>                 
                    </div>
                    <div className="row">
                        <div className="col-sm4 col-md-3 offset-md-1">
                            <label htmlFor="CodigoDeBarra" className="col-form-label">Codigo de Barra <span className="text-danger">*</span>:
                            </label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <input type="text"
                                    name = "CodigoDeBarra"
                                    value={Item.CodigoDeBarra}
                                    className="form-control"
                            />
                        </div>                 
                    </div>
                    <div className="row">
                        <div className="col-sm-4 col-md-3 offset-md-1">
                            <label htmlFor="IdCategoria" className="col-form-label">Categoria <span className="text-danger">*</span>:</label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <select name="IdCategoria" className='form-control' value={Item?.IdCategoria}>
                                <option value="" key={1}></option>
                                {Categorias?.map((x) => (
                                    <option value={x.IdCategoria} key={x.IdCategoria}>
                                        {x.Nombre}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-sm-4 col-md-3 offset-md-1">
                            <label htmlFor="FechaAlta" className="col-form-label">Fecha Alta <span className="text danger">*</span>:</label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <input type="date"
                             className="form-control"
                             name='FechaAlta'
                             value={Item?.FechaAlta}
                            />                        
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-sm-4 col-md-3 offset-md-1">
                            <label htmlFor="FechaAlta" className="col-form-label">Fecha Alta <span className="text danger">*</span>:</label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <input type="date"
                             className="form-control"
                             name='FechaAlta'
                             value={Item?.FechaAlta}
                            />                        
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-sm-4 col-md-3 offset-md-1">
                            <label htmlFor="Activo" className="col-form-label">Activo<span className="text danger">*</span>:</label>
                        </div>
                        <div className="col-sm-8 col-md-6">
                            <select name="Activo"
                            className='form-control'
                            value={Item?.Activo}
                            disabled
                            >
                                <option value={null}></option>
                                <option value={false}>NO</option>
                                <option value={true}>SI</option>

                            </select>
                      
                        </div>
                    </div>
                </fieldset>
                <hr />
                <div className="row justify-content-center">
                    <div className="col text-center botones">
                        {AccionABMC !== "C" && (
                            <button type='submit'
                                    className='btn btn-primary'
                                    onClick={() => Grabar()}>
                                        <i className="fa fa-check">Grabar</i>
                            </button>
                        )}
                        <button  type="button" className="btn btn-warning" onClick={() => Volver()}>
                            <i className="fa-fa-undo"></i>
                            {AccionABMC === 'C' ? "Volver" : "Cancelar"}
                        </button>
                    </div>
                </div>

                <div className="row alert alert-danger mensajesAlert">
                    <i className="fa fa-exclamation-sign"></i>
                    Revisar los datos ingresados
                </div>
            </div>
        </form>
    );
}