import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');

    const loadProducts = async () => {
        const res = await api.get(`/SanPham?search=${search}`);
        setProducts(res.data);
    };

    useEffect(() => {
        loadProducts();
    }, [search]);

    return (
        <div>
            <h3>DANH SÁCH SẢN PHẨM</h3>
            <input placeholder="Tìm kiếm tên..." onChange={e => setSearch(e.target.value)} />
            <table border="1" width="100%" style={{ marginTop: '10px' }}>
                <thead>
                    <tr>
                        <th>Mã SP</th>
                        <th>Tên SP</th>
                        <th>Giá</th>
                        <th>Tồn kho</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.maSP}>
                            <td>{p.maSP}</td>
                            <td>{p.tenSP}</td>
                            <td>{p.donGia.toLocaleString()}đ</td>
                            <td>{p.soLuongTon}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductList;