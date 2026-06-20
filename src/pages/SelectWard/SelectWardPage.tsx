import React from "react";
import styled, { keyframes } from "styled-components";
import { Page, Icon, useNavigate } from "zmp-ui";
import logo from "@/assets/logo.png";

const wards = [
    {
        id: "xa-go-dau",
        name: "Xã Gò Dầu",
        district: "Huyện Gò Dầu",
        province: "Tỉnh Tây Ninh",
    },
];

const SelectWardPage: React.FC = () => {
    const navigate = useNavigate();

    const handleSelect = () => {
        navigate("/hanh-chinh-cong");
    };

    return (
        <StyledPage>
            <Header>
                <HeaderInner>
                    <BackButton onClick={() => navigate(-1)}>
                        <Icon icon="zi-arrow-left" size={22} />
                    </BackButton>
                    <LogoImg src={logo} alt="Logo" />
                </HeaderInner>
            </Header>

            <Content>
                <IllustrationWrap>
                    <IllustrationCircle>
                        <Icon icon="zi-location" size={40} />
                    </IllustrationCircle>
                </IllustrationWrap>

                <PageTitle>Chọn Xã / Phường</PageTitle>
                <PageDesc>
                    Vui lòng chọn xã/phường để sử dụng dịch vụ hành chính công
                </PageDesc>

                <WardList>
                    {wards.map((ward, index) => (
                        <WardCard
                            key={ward.id}
                            $delay={index * 80}
                            onClick={handleSelect}
                        >
                            <WardIconWrap>
                                <Icon icon="zi-location" size={24} />
                            </WardIconWrap>
                            <WardInfo>
                                <WardName>{ward.name}</WardName>
                                <WardDetail>
                                    {ward.district} · {ward.province}
                                </WardDetail>
                            </WardInfo>
                            <ArrowWrap>
                                <Icon icon="zi-chevron-right" size={20} />
                            </ArrowWrap>
                        </WardCard>
                    ))}
                </WardList>
            </Content>
        </StyledPage>
    );
};

export default SelectWardPage;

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

const pulse = keyframes`
    0%, 100% { transform: scale(1); opacity: 0.6; }
    50% { transform: scale(1.05); opacity: 0.8; }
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
    padding: 32px 16px 100px;
`;

const IllustrationWrap = styled.div`
    display: flex;
    justify-content: center;
    margin-bottom: 24px;
`;

const IllustrationCircle = styled.div`
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #003d73 0%, #00568f 100%);
    display: grid;
    place-items: center;
    color: #ffffff;
    box-shadow: 0 12px 32px rgba(0, 61, 115, 0.3);
    position: relative;

    &::after {
        content: "";
        position: absolute;
        inset: -8px;
        border-radius: 50%;
        border: 2px solid rgba(0, 61, 115, 0.15);
        animation: ${pulse} 2s ease-in-out infinite;
    }
`;

const PageTitle = styled.h1`
    margin: 0;
    text-align: center;
    color: #003d73;
    font-size: calc(24px * var(--app-font-scale));
    font-weight: 950;
    letter-spacing: -0.3px;
`;

const PageDesc = styled.p`
    margin: 8px 0 32px;
    text-align: center;
    color: #64748b;
    font-size: calc(14px * var(--app-font-scale));
    font-weight: 550;
    line-height: 1.5;
`;

const WardList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const WardCard = styled.button<{ $delay: number }>`
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    padding: 20px;
    border: 2px solid #e8edf3;
    border-radius: 20px;
    background: #ffffff;
    text-align: left;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(0, 51, 102, 0.06);
    animation: ${fadeInUp} 0.45s ease both;
    animation-delay: ${({ $delay }) => $delay}ms;
    transition: all 0.2s ease;

    &:active {
        transform: scale(0.98);
        border-color: #003d73;
        box-shadow: 0 4px 20px rgba(0, 61, 115, 0.15);
    }
`;

const WardIconWrap = styled.div`
    width: 52px;
    height: 52px;
    flex: 0 0 52px;
    border-radius: 16px;
    background: linear-gradient(145deg, rgba(0, 61, 115, 0.08), rgba(0, 61, 115, 0.15));
    border: 1px solid rgba(0, 61, 115, 0.1);
    display: grid;
    place-items: center;
    color: #003d73;
    box-shadow: 0 4px 12px rgba(0, 61, 115, 0.08);
`;

const WardInfo = styled.div`
    flex: 1;
    min-width: 0;
`;

const WardName = styled.div`
    color: #1e293b;
    font-size: calc(17px * var(--app-font-scale));
    font-weight: 850;
    line-height: 1.2;
`;

const WardDetail = styled.div`
    margin-top: 4px;
    color: #64748b;
    font-size: calc(13px * var(--app-font-scale));
    font-weight: 550;
    line-height: 1.4;
`;

const ArrowWrap = styled.div`
    flex: 0 0 auto;
    color: #003d73;
    display: flex;
    align-items: center;
`;
