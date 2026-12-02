import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { authRoutes, publicRoute } from '.'
import ProtectedRoute from './ProtectedRoute'

const AppRouter = () => {
    return (
        <Routes >
            <Route >
                {
                    authRoutes?.map(item => {
                        return <Route key={item.id} path={item.path} element={item.component} />
                    })
                }
            </Route>
            <Route element={<ProtectedRoute />}>
                {
                    publicRoute?.map(item => {
                        return <Route key={item.id} path={item.path} element={item.component} />
                    })
                }
            </Route>
        </Routes>
    )
}

export default AppRouter
