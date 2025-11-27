import request from '@/utils/request'

export const userRegisterService = (
  username: string,
  password: string,
  repassword: string
) => {
  return request.post('/api/reg', {
    username,
    password,
    repassword
  })
}

export const userLoginServie = (username: string, password: string) => {
  return request.post('/api/login', {
    username,
    password
  })
}

export const userGetInfoService = () => {
  return request.get('/my/userinfo')
}

export const userUpdateInfoServive = (data: object) => {
  return request.put('/my/userinfo', data)
}

export const userUpdateAvatorService = (avatar: string) => {
  return (
    request.patch('/my/update/avatar'),
    {
      avatar
    }
  )
}

export const userUpdatePasswordService = (data: object) => {
  return request.patch('/my/updatepwd', data)
}
