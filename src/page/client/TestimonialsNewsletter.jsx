import React from 'react';
import { Star } from 'lucide-react';
import '../style/TestimonialsNewsletter.css';
import {Button, Card, Image, Input} from "antd";
import avt from "../../assets/avt.jpg";
const TestimonialsNewsletter = () => {
    const testimonials = [
        {
            id: 1,
            name: "Võ Hoàng Hưng",
            role: "Lập trình viên Full-stack",
            content: "Laptop tôi mua từ Proshop có cấu hình mạnh, chạy mượt các IDE và Docker. Pin trâu, làm việc cả ngày không lo hết pin. Hỗ trợ kỹ thuật rất nhiệt tình và chuyên nghiệp.",
            rating: 5
        },
        {
            id: 2,
            name: "Từ Quốc Chung",
            role: "Sinh viên Đại học",
            content: "Laptop giá cả hợp lý, phù hợp với sinh viên. Màn hình sắc nét, học online và làm bài tập rất tiện. Giao hàng nhanh, đóng gói cẩn thận. Rất hài lòng với dịch vụ.",
            rating: 5
        },
        {
            id: 3,
            name: "Võ Hồng Thịnh",
            role: "Giám đốc Marketing",
            content: "Thiết kế đẹp, sang trọng phù hợp với môi trường công sở. Hiệu năng ổn định, xử lý tốt các tác vụ đa nhiệm. Chính sách bảo hành minh bạch, đổi trả dễ dàng.",
            rating: 4
        }
    ];

    return (
        <>
            {/* Testimonials Section */}
            <section className="testimonials-section">
                <div className="container-x">
                    <h2 className="section-title-test">Khách Hàng Nói Gì Về Chúng Tôi</h2>
                    <div className="testimonials-grid">
                        {testimonials.map((testimonial) => (
                            <Card key={testimonial.id} className="testimonial-card">
                                <div className="testimonial-content">
                                    <div className="rating-stars">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`star-icon ${i < testimonial.rating ? 'filled' : ''}`}
                                            />
                                        ))}
                                    </div>

                                    <blockquote className="testimonial-text">
                                        <p>{testimonial.content}</p>
                                    </blockquote>

                                    <div className="testimonial-author">
                                        <div className="author-avatar">
                                            <Image
                                                src={avt}
                                                alt={testimonial.name}
                                                width={40}
                                                height={40}
                                                className="avatar-image"
                                                onError={(e) => {
                                                    e.target.src = '/avatars/default-avatar.jpg';
                                                    e.target.onerror = null;
                                                }}
                                            />
                                        </div>
                                        <div className="author-info">
                                            <p className="author-name">{testimonial.name}</p>
                                            <p className="author-role">{testimonial.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsletter-section">
                <div className="container-fluid">
                    <div className="newsletter-content">
                        <h2 className="newsletter-title">Đăng ký nhận thông tin khuyến mãi</h2>
                        <p className="newsletter-subtitle">
                            Nhận ngay voucher giảm giá 500.000đ cho đơn hàng đầu tiên khi đăng ký
                        </p>

                        <form className="newsletter-form">
                            <Input
                                type="email"
                                placeholder="Email của bạn"
                                className="email-input"
                                required
                            />
                            <Button type="submit" className="subscribe-button">
                                Đăng ký ngay
                            </Button>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default TestimonialsNewsletter;