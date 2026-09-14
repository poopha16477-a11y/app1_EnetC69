import React from 'react';

export default function FormSelectFile() {
    const inputFile = React.useRef()
    const selectMaxFile = React.useRef()
    const selectFile = React.useRef()

    let MaxNumfile = [1,2,3,4,5]
    let MaxSize = [50,100,200,500,1000]

    const onChangeMaxFile = () => {
        let maxNumFiles = selectMaxFile.current.value
        let maxSize = selectFile.current.value

        if(inputFile.current.files.length>maxNumFiles) {
            alert(`เลือกได้ไม่เกิน ${maxNumFiles} ไฟล์`)
            return
        }
        for(let f of inputFile.current.files) {
            if(f.size>maxSize*1000) {
                alert(`ขนาดของแต่ละไฟล์ต้องไม่เกิน ${maxSize} KB`)
                return
            }
        }
        alert('Files OK')
    }
    return(
        <div className='mt-4 mx-auto p-3 rounded' style={{width:'400px',backgroundColor:'#cee'}}>
            <form>
                <div className="form-group mb-3">
                    <label htmlFor="maxNumFiles" className="form-label">จำนวนไฟล์สูงสุด</label>
                    <select id="maxNumFiles" className="form-select form-select-sm" ref={selectMaxFile}>
                    {
                        MaxNumfile.map(i => {
                            return <option value={i}>{i}</option>
                        })
                    }
                    </select>
                </div>
                <div>
                    <label htmlFor="maxSize" className="form-label">ขนาดไฟล์สูงสุด (KB)</label>
                    <select id="maxSize" className="form-select form-select-sm" ref={selectFile}>
                    {
                        MaxSize.map(i => {
                            return <option value={i}>{i}</option>
                        })
                    }
                    </select>
                </div>
                <div className=" form-group mb-3">
                    <label htmlFor="inputFile" className="form-label">เลือกไฟล์</label>
                    <input type="file" id="inputFile" className="form-control form-control-sm" ref={inputFile} multiple/>
                </div>
                <div className="text-center mt-4">
                    <button type='button' className='btn btn-sm btn-primary px-4' onClick={onChangeMaxFile}>
                        OK
                    </button>

                </div>
            </form>

        </div>
    )
}