import request from '@/utils/request'

export const artGetChannelsService = () => {
  return request.get('/my/cate/list')
}

export const artAddChannelsService = (data: object) => {
  return request.post('/my/cate/add', data)
}

export const artEditChannelsService = (data: object) => {
  return request.put('/my/cate/info', data)
}

export const artDeleteChannelsService = (id: string) => {
  return request.delete('/my/cate/del', {
    params: {
      id
    }
  })
}

export const artGetListServive = (params: object) => {
  return request.get('/my/article/list', {
    params
  })
}

export const artPublishService = (data: object) => {
  return request.post('/my/article/add', data)
}

export const artGetDetailService = (id: string) => {
  return request.get('/my/article/info', {
    params: {
      id
    }
  })
}

export const artUpdateService = (data: any) => {
  return request.put('/my/article/info', data)
}

export const artDeleteArtServive = (id: string) => {
  return request.delete('/my/article/info', {
    params: {
      id
    }
  })
}
