import React from "react";
import styled, { keyframes } from "styled-components";
import { Page, Icon, useNavigate } from "zmp-ui";
import logo from "@/assets/logo.png";

import GOVERNMENT from "@/assets/icons/customers.png";
import CUSTOMER_SERVICE from "@/assets/icons/customer-service.png";
import DOCUMENTS_ICON from "@/assets/icons/documents.png";
import SECURITY from "@/assets/icons/security.png";

type ServiceApp = {
    id: string;
    label: string;
    description: string;
    icon: string;
    path?: string;
    color: string;
    badge?: string;
};

const services: ServiceApp[] = [
    {
        id: "hanh-chinh-cong",
        label: "Hành chính công",
        description:
            "Dịch vụ công trực tuyến, tra cứu hồ sơ, phản ánh, đặt lịch hẹn",
        icon: GOVERNMENT,
        path: "/hanh-chinh-cong",
        color: "#0057a0",
        badge: "HOT",
    },
    {
        id: "y-te",
        label: "Y tế",
        description:
            "Đặt lịch khám bệnh, tra cứu BHYT, thông tin cơ sở y tế",
        icon: CUSTOMER_SERVICE,
        color: "#dc2626",
    },
    {
        id: "giao-duc",
        label: "Giáo dục",
        description:
            "Thông tin trường học, tuyển sinh, kết quả học tập trực tuyến",
        icon: DOCUMENTS_ICON,
        color: "#0e7490",
    },
    {
        id: "chuyen-doi-so",
        label: "Chuyển đổi số",
        description:
            "Hạ tầng số, dữ liệu số, nền tảng số, an toàn thông tin",
        icon: SECURITY,
        color: "#7c3aed",
    },
];

const ServicesPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <StyledPage>
            <Header>
                <HeaderInner>
                    <BackButton onClick={() => navigate("/")}>
                        <Icon icon="zi-arrow-left" size={22} />
                    </BackButton>
                    <LogoImg src={logo} alt="Skill Trip X" />
                </HeaderInner>
            </Header>

            <Content>
                <PageTitle>Dịch vụ</PageTitle>
                <PageDesc>
                    Các dịch vụ công dân số trên nền tảng Skill Trip X
                </PageDesc>

                <ServiceList>
                    {services.map((svc, index) => (
                        <ServiceCard
                            key={svc.id}
                            $delay={index * 60}
                            onClick={() => svc.path && navigate(svc.path)}
                            $disabled={!svc.path}
                        >
                            <ServiceIconWrap $color={svc.color}>
                                <ServiceIconImg src={svc.icon} alt="" />
                                {svc.badge && (
                                    <ServiceBadge>{svc.badge}</ServiceBadge>
                                )}
                            </ServiceIconWrap>

                            <ServiceInfo>
                                <ServiceName>{svc.label}</ServiceName>
                                <ServiceDesc>{svc.description}</ServiceDesc>
                            </ServiceInfo>

                            <ArrowWrap $hasPath={!!svc.path}>
                                {svc.path ? (
                                    <Icon
                                        icon="zi-chevron-right"
                                        size={20}
                                    />
                                ) : (
                                    <ComingSoon>Sắp ra mắt</ComingSoon>
                                )}
                            </ArrowWrap>
                        </ServiceCard>
                    ))}
                </ServiceList>
            </Content>

            <BottomNav>
                <NavItem onClick={() => navigate("/")}>
                    <Icon icon="zi-home" size={24} />
                    <span>Khám phá</span>
                </NavItem>
                <NavItem $active>
                    <Icon icon="zi-list-1" size={24} />
                    <span>Dịch vụ</span>
                </NavItem>
                <NavItem onClick={() => navigate("/news")}>
                    <Icon icon="zi-post" size={24} />
                    <span>Tin tức</span>
                </NavItem>
                <NavItem onClick={() => navigate("/profile")}>
                    <Icon icon="zi-user" size={24} />
                    <span>Tài khoản</span>
                </NavItem>
            </BottomNav>
        </StyledPage>
    );
};

export default ServicesPage;

const fadeInUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(18px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`;

const StyledPage = styled(Page)`
    min-height: 100vh;
    max-width: 430px;
    margin: 0 auto;
    background: #f5f8fc;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
        Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
`;

const Header = styled.header`
    position: sticky;
    top: 0;
    z-index: 20;
    padding: calc(12px + var(--zaui-safe-area-inset-top, 0px)) 16px 12px;
    background: #ffffff;
    border-bottom: 1px solid #e8edf3;
    box-shadow: 0 2px 12px rgba(0, 51, 102, 0.08);
`;

const HeaderInner = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

const BackButton = styled.button`
    width: 36px;
    height: 36px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background: #f8fafc;
    color: #003d73;
    display: grid;
    place-items: center;

    &:active {
        transform: scale(0.93);
        background: #eef4fa;
    }
`;

const LogoImg = styled.img`
    width: 110px;
    height: 32px;
    object-fit: contain;
    display: block;
`;

const Content = styled.main`
    padding: 24px 16px 100px;
`;

const PageTitle = styled.h1`
    margin: 0;
    color: #003d73;
    font-size: calc(26px * var(--app-font-scale));
    font-weight: 950;
    letter-spacing: -0.3px;
`;

const PageDesc = styled.p`
    margin: 6px 0 24px;
    color: #64748b;
    font-size: calc(14px * var(--app-font-scale));
    font-weight: 550;
    line-height: 1.45;
`;

const ServiceList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
`;

const ServiceCard = styled.button<{ $delay: number; $disabled?: boolean }>`
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    padding: 18px;
    border: 1px solid #e8edf3;
    border-radius: 20px;
    background: #ffffff;
    text-align: left;
    cursor: ${({ $disabled }) => ($disabled ? "default" : "pointer")};
    box-shadow: 0 4px 16px rgba(0, 51, 102, 0.06);
    animation: ${fadeInUp} 0.45s ease both;
    animation-delay: ${({ $delay }) => $delay}ms;
    transition: transform 0.18s ease, box-shadow 0.18s ease;

    &:active {
        transform: ${({ $disabled }) =>
            $disabled ? "none" : "scale(0.98)"};
        box-shadow: ${({ $disabled }) =>
            $disabled
                ? "0 4px 16px rgba(0, 51, 102, 0.06)"
                : "0 2px 8px rgba(0, 51, 102, 0.1)"};
    }
`;

const ServiceIconWrap = styled.div<{ $color: string }>`
    position: relative;
    width: 60px;
    height: 60px;
    flex: 0 0 60px;
    border-radius: 18px;
    background: ${({ $color }) =>
        `linear-gradient(145deg, ${$color}15, ${$color}25)`};
    border: 1px solid ${({ $color }) => `${$color}18`};
    display: grid;
    place-items: center;
    box-shadow: 0 6px 18px ${({ $color }) => `${$color}15`};
`;

const ServiceIconImg = styled.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
    filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.1));
`;

const ServiceBadge = styled.span`
    position: absolute;
    top: -5px;
    right: -5px;
    padding: 2px 7px;
    border-radius: 999px;
    background: linear-gradient(135deg, #f7941d, #e8751a);
    color: #ffffff;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 0.3px;
    box-shadow: 0 2px 6px rgba(247, 148, 29, 0.4);
`;

const ServiceInfo = styled.div`
    flex: 1;
    min-width: 0;
`;

const ServiceName = styled.div`
    color: #1e293b;
    font-size: calc(17px * var(--app-font-scale));
    font-weight: 850;
    line-height: 1.2;
`;

const ServiceDesc = styled.div`
    margin-top: 5px;
    color: #64748b;
    font-size: calc(13px * var(--app-font-scale));
    font-weight: 550;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
`;

const ArrowWrap = styled.div<{ $hasPath: boolean }>`
    flex: 0 0 auto;
    color: ${({ $hasPath }) => ($hasPath ? "#003d73" : "#94a3b8")};
    display: flex;
    align-items: center;
`;

const ComingSoon = styled.span`
    padding: 4px 10px;
    border-radius: 999px;
    background: #f1f5f9;
    color: #94a3b8;
    font-size: calc(11px * var(--app-font-scale));
    font-weight: 750;
    white-space: nowrap;
`;

const BottomNav = styled.nav`
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    z-index: 20;
    width: min(100vw, 430px);
    height: calc(68px + var(--zaui-safe-area-inset-bottom, 0px));
    padding-bottom: var(--zaui-safe-area-inset-bottom, 0px);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: rgba(255, 255, 255, 0.97);
    border-top: 1px solid #e2e8f0;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.06);
    backdrop-filter: blur(20px);
`;

const NavItem = styled.button<{ $active?: boolean }>`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    border: 0;
    background: transparent;
    color: ${({ $active }) => ($active ? "#003d73" : "#94a3b8")};
    font-size: calc(10px * var(--app-font-scale));
    font-weight: ${({ $active }) => ($active ? 800 : 600)};
    transition: all 0.2s ease;

    &::before {
        content: "";
        position: absolute;
        top: 0;
        width: 28px;
        height: 3px;
        border-radius: 999px;
        background: ${({ $active }) => ($active ? "#f7941d" : "transparent")};
    }

    &:active {
        transform: scale(0.93);
    }
`;
