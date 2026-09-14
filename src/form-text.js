import React from 'react';

export default function FormText() {
    const textPswd = React.useRef()
    const textPswd2 = React.useRef()

    const onBlurPassword = () => {
        let pswd = textPswd.current.value
        if(pswd!=='' && !pswd.match(/^[0-9a-zA-Z]+$/)) {
            textPswd.current.value = ''
            alert('ต้องเป็น0-9,a-z,A-Z เท่านั้น')
        }
    }
    const onBlurPassword2 = () => {
        if(textPswd.current.value!==textPswd2.current.value) {
            textPswd2.current.value = ''
            alert('รหัสผ่านทั้งสองช่องไม่ตรงกัน')
        }
    }
    return(
        <div className='mt-4 mx-auto p-3 rounded' style={{width:'400px',backgroundColor:'#cee'}}>
            <form>
                <div className='form-group mb-2'>
                    <label htmlFor='login' className='form-label'>ชื่อผู้ใช้(Login)</label>
                    <input type='text' id='login' name='login' maxLength={10} className='form-control form-comtrol-sm' />
                </div>
                <div className='form-group mb-2'>
                    <label htmlFor='password' className='form-label'>รหัสผ่าน</label>
                    <input type='password' id='pswd' name='pswd'  className='form-control form-control-sm'  ref={textPswd} onBlur={onBlurPassword}/>
                </div>
                <div className='form-group mb-2'>
                    <label htmlFor='password2' className='form-label'>ใส่รหัสผ่านซ้ำ</label>
                    <input type='password' id='pswd2' name='pswd2' className='form-control form-control-sm' ref={textPswd2} onBlur={onBlurPassword2} />
                </div>
                <div className='form-group mb-4'>
                    <label htmlFor="memo" >บันทึกช่วยจำ</label>
                    <textarea id='memo' name='memo' aria-rowindextext="2" maxLength="200" className='form-control form-control-sm' > 
                    </textarea>
                    <div className="text-center">
                        <button type='btn btn-sm px-4' className='btn btn-primary mt-2'>
                            OK
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}