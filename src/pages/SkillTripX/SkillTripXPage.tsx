import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import { Page, Icon, useNavigate } from "zmp-ui";
import logo from "@/assets/logo.png";
import GOVERNMENT from "@/assets/icons/customers.png";
import STAR from "@/assets/icons/star.png";
import LUGGAGE from "@/assets/icons/luggage.png";
import TELEVISION from "@/assets/icons/television.png";
import MANAGEMENT from "@/assets/icons/management.png";
import MANUFACTURE from "@/assets/icons/manufacture.png";
import RECRUITMENT from "@/assets/icons/recruitment.png";
import DOCUMENTS from "@/assets/icons/grammar.png";
import CONTRACT from "@/assets/icons/contract.png";
import MEDAL from "@/assets/icons/medal.png";
import SECURITY from "@/assets/icons/security.png";
import WORLD_TOUR from "@/assets/icons/world-tour.png";
import HOTEL from "@/assets/icons/hotel.png";
import RESTAURANT from "@/assets/icons/restaurant.png";
import SEARCH from "@/assets/icons/search.png";
import HISTORY from "@/assets/icons/history.png";
import CUSTOMER_SERVICE from "@/assets/icons/customer-service.png";
import DOCUMENTS_ICON from "@/assets/icons/documents.png";

type AppItem = {
    id: string;
    label: string;
    icon: string;
    path?: string;
    color: string;
    badge?: string;
    category: string;
};

const apps: AppItem[] = [
    {
        id: "hanh-chinh-cong",
        label: "Hành chính công",
        icon: GOVERNMENT,
        path: "/hanh-chinh-cong",
        color: "#0057a0",
        badge: "HOT",
        category: "Dịch vụ công",
    },
    /*     {
        id: "y-te",
        label: "Y tế",
        icon: CUSTOMER_SERVICE,
        color: "#dc2626",
        category: "Dịch vụ công",
    },
    {
        id: "giao-duc",
        label: "Giáo dục",
        icon: DOCUMENTS_ICON,
        color: "#0e7490",
        category: "Dịch vụ công",
    }, */
];

const categories = [
    "Tất cả",
    "Dịch vụ công",
    "Du lịch",
    "Kinh tế",
    "Truyền thông",
    "Tiện ích",
];

const SkillTripXPage: React.FC = () => {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState("Tất cả");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredApps = apps.filter(app => {
        const matchesCategory =
            activeCategory === "Tất cả" || app.category === activeCategory;
        const matchesSearch = app.label
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const featuredApp = apps.find(a => a.id === "hanh-chinh-cong")!;

    return (
        <StyledPage>
            <PlatformHeader>
                <HeaderTop>
                    <LogoArea>
                        <LogoIcon>
                            <LogoImg src={logo} alt="Skill Trip X" />
                        </LogoIcon>
                    </LogoArea>
                </HeaderTop>

                <SearchBar>
                    <SearchIcon>
                        <Icon icon="zi-search" size={20} />
                    </SearchIcon>
                    <SearchInput
                        placeholder="Tìm kiếm dịch vụ, ứng dụng..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                    />
                </SearchBar>
            </PlatformHeader>

            <ContentArea>
                <FeaturedBanner onClick={() => navigate(featuredApp.path!)}>
                    <BannerGlow />
                    <BannerContent>
                        <BannerIconWrap>
                            <BannerIconImg src={featuredApp.icon} alt="" />
                        </BannerIconWrap>
                        <BannerText>
                            <BannerTitle>Hành chính công</BannerTitle>
                            <BannerDesc>
                                Dịch vụ công trực tuyến · Tra cứu hồ sơ · Phản
                                ánh · Đặt lịch hẹn
                            </BannerDesc>
                            <BannerAction>
                                Mở ứng dụng
                                <Icon icon="zi-chevron-right" size={16} />
                            </BannerAction>
                        </BannerText>
                    </BannerContent>
                    <BannerBadge>Nổi bật</BannerBadge>
                </FeaturedBanner>

                <CategoryScroller>
                    {categories.map(cat => (
                        <CategoryChip
                            key={cat}
                            $active={activeCategory === cat}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </CategoryChip>
                    ))}
                </CategoryScroller>

                <SectionLabel>
                    {activeCategory === "Tất cả"
                        ? "Tất cả ứng dụng"
                        : activeCategory}
                </SectionLabel>

                <AppGrid>
                    {filteredApps.map((app, index) => (
                        <AppCard
                            key={app.id}
                            onClick={() => app.path && navigate(app.path)}
                            $delay={index * 40}
                        >
                            <AppIconWrap $color={app.color}>
                                <AppIconImg src={app.icon} alt="" />
                                {app.badge && <AppBadge>{app.badge}</AppBadge>}
                            </AppIconWrap>
                            <AppLabel>{app.label}</AppLabel>
                            <AppCategory>{app.category}</AppCategory>
                        </AppCard>
                    ))}
                </AppGrid>

                {filteredApps.length === 0 && (
                    <EmptyState>
                        <Icon icon="zi-search" size={48} />
                        <EmptyText>Không tìm thấy ứng dụng</EmptyText>
                    </EmptyState>
                )}

                <BottomSpacer />
            </ContentArea>

            <PlatformBottomNav>
                <PlatformNavItem $active>
                    <Icon icon="zi-home" size={24} />
                    <span>Khám phá</span>
                </PlatformNavItem>
                <PlatformNavItem onClick={() => navigate("/services")}>
                    <Icon icon="zi-list-1" size={24} />
                    <span>Dịch vụ</span>
                </PlatformNavItem>
                <PlatformNavItem onClick={() => navigate("/news")}>
                    <Icon icon="zi-post" size={24} />
                    <span>Tin tức</span>
                </PlatformNavItem>
                <PlatformNavItem onClick={() => navigate("/profile")}>
                    <Icon icon="zi-user" size={24} />
                    <span>Tài khoản</span>
                </PlatformNavItem>
            </PlatformBottomNav>
        </StyledPage>
    );
};

export default SkillTripXPage;
const LogoImg = styled.img`
    width: 120px;
    height: 36px;
    object-fit: contain;
    display: block;
`;
const fadeInUp = keyframes`
    from {
        opacity: 0;
        transform: translateY(16px);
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

const PlatformHeader = styled.header`
    position: sticky;
    top: 0;
    z-index: 20;
    padding: calc(12px + var(--zaui-safe-area-inset-top, 0px)) 16px 14px;
    background: #ffffff;
    border-bottom: 1px solid #e8edf3;
    box-shadow: 0 2px 12px rgba(0, 51, 102, 0.08);
`;

const HeaderTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
`;

const LogoArea = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const LogoIcon = styled.div`
    height: 40px;
    display: grid;
    place-items: center;
`;

const HeaderRight = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
`;

const HeaderIconButton = styled.button`
    position: relative;
    width: 38px;
    height: 38px;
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

const NotifDot = styled.div`
    position: absolute;
    top: 8px;
    right: 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #f7941d;
    border: 2px solid #ffffff;
`;

const SearchBar = styled.div`
    position: relative;
    display: flex;
    align-items: center;
`;

const SearchIcon = styled.div`
    position: absolute;
    left: 14px;
    color: #94a3b8;
    display: flex;
    pointer-events: none;
`;

const SearchInput = styled.input`
    width: 100%;
    height: 42px;
    padding: 0 14px 0 42px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background: #f8fafc;
    color: #1e293b;
    font-size: calc(14px * var(--app-font-scale));
    font-weight: 500;
    outline: none;

    &::placeholder {
        color: #94a3b8;
    }

    &:focus {
        border-color: #003d73;
        background: #ffffff;
        box-shadow: 0 0 0 3px rgba(0, 61, 115, 0.1);
    }
`;

const ContentArea = styled.main`
    padding-top: 4px;
`;

const FeaturedBanner = styled.div`
    position: relative;
    margin: 14px 14px 6px;
    padding: 20px;
    border-radius: 20px;
    background: linear-gradient(135deg, #002244 0%, #003d73 50%, #00568f 100%);
    overflow: hidden;
    cursor: pointer;
    box-shadow: 0 12px 28px rgba(0, 34, 68, 0.35);

    &:active {
        transform: scale(0.98);
    }
`;

const BannerGlow = styled.div`
    position: absolute;
    top: -40px;
    right: -40px;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: radial-gradient(
        circle,
        rgba(247, 148, 29, 0.35),
        transparent 70%
    );
    pointer-events: none;
`;

const BannerContent = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: 16px;
`;

const BannerIconWrap = styled.div`
    width: 64px;
    height: 64px;
    flex: 0 0 64px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.2);
    display: grid;
    place-items: center;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(8px);
`;

const BannerIconImg = styled.img`
    width: 40px;
    height: 40px;
    object-fit: contain;
    filter: brightness(0) invert(1) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
`;

const BannerText = styled.div`
    flex: 1;
    min-width: 0;
`;

const BannerTitle = styled.div`
    color: #ffffff;
    font-size: calc(19px * var(--app-font-scale));
    font-weight: 900;
    line-height: 1.15;
    letter-spacing: -0.2px;
`;

const BannerDesc = styled.div`
    margin-top: 6px;
    color: rgba(255, 255, 255, 0.7);
    font-size: calc(12px * var(--app-font-scale));
    font-weight: 500;
    line-height: 1.4;
`;

const BannerAction = styled.div`
    margin-top: 10px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: #f7941d;
    font-size: calc(13px * var(--app-font-scale));
    font-weight: 800;
`;

const BannerBadge = styled.div`
    position: absolute;
    top: 14px;
    right: 14px;
    padding: 4px 10px;
    border-radius: 999px;
    background: linear-gradient(135deg, #f59e0b, #f97316);
    color: #ffffff;
    font-size: calc(11px * var(--app-font-scale));
    font-weight: 800;
    box-shadow: 0 4px 10px rgba(245, 158, 11, 0.35);
`;

const CategoryScroller = styled.div`
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 16px 14px 8px;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`;

const CategoryChip = styled.button<{ $active?: boolean }>`
    flex: 0 0 auto;
    height: 36px;
    padding: 0 16px;
    border: 1.5px solid
        ${({ $active }) => ($active ? "#003d73" : "rgba(0, 0, 0, 0.08)")};
    border-radius: 999px;
    background: ${({ $active }) =>
        $active
            ? "linear-gradient(135deg, #003d73, #00568f)"
            : "rgba(255, 255, 255, 0.9)"};
    color: ${({ $active }) => ($active ? "#ffffff" : "#475569")};
    font-size: calc(13px * var(--app-font-scale));
    font-weight: ${({ $active }) => ($active ? 800 : 650)};
    white-space: nowrap;
    box-shadow: ${({ $active }) =>
        $active
            ? "0 4px 12px rgba(0, 61, 115, 0.25)"
            : "0 2px 6px rgba(0, 0, 0, 0.04)"};

    &:active {
        transform: scale(0.95);
    }
`;

const SectionLabel = styled.h2`
    margin: 12px 16px 8px;
    color: #003d73;
    font-size: calc(18px * var(--app-font-scale));
    font-weight: 900;
    letter-spacing: -0.2px;
`;

const AppGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 6px 4px;
    padding: 4px 10px;
`;

const AppCard = styled.button<{ $delay: number }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 10px 4px 8px;
    border: 0;
    border-radius: 16px;
    background: transparent;
    cursor: pointer;
    animation: ${fadeInUp} 0.4s ease both;
    animation-delay: ${({ $delay }) => $delay}ms;

    &:active {
        transform: scale(0.93);
        background: rgba(247, 148, 29, 0.08);
    }
`;

const AppIconWrap = styled.div<{ $color: string }>`
    position: relative;
    width: 58px;
    height: 58px;
    border-radius: 18px;
    background: ${({ $color }) => {
        const hex = $color;
        return `linear-gradient(145deg, ${hex}18, ${hex}28)`;
    }};
    border: 1px solid ${({ $color }) => `${$color}20`};
    display: grid;
    place-items: center;
    box-shadow: 0 6px 16px ${({ $color }) => `${$color}18`};
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    ${AppCard}:active & {
        transform: translateY(1px);
    }
`;

const AppIconImg = styled.img`
    width: 34px;
    height: 34px;
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
`;

const AppBadge = styled.span`
    position: absolute;
    top: -4px;
    right: -4px;
    padding: 2px 6px;
    border-radius: 999px;
    background: linear-gradient(135deg, #f7941d, #e8751a);
    color: #ffffff;
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 0.3px;
    box-shadow: 0 2px 6px rgba(247, 148, 29, 0.4);
`;

const AppLabel = styled.span`
    color: #334155;
    font-size: calc(12px * var(--app-font-scale));
    font-weight: 750;
    line-height: 1.2;
    text-align: center;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 28px;
`;

const AppCategory = styled.span`
    color: #94a3b8;
    font-size: calc(10px * var(--app-font-scale));
    font-weight: 600;
    line-height: 1;
`;

const EmptyState = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 48px 24px;
    color: #94a3b8;
`;

const EmptyText = styled.div`
    font-size: calc(15px * var(--app-font-scale));
    font-weight: 700;
    color: #64748b;
`;

const BottomSpacer = styled.div`
    height: 90px;
`;

const PlatformBottomNav = styled.nav`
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

const PlatformNavItem = styled.button<{ $active?: boolean }>`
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
